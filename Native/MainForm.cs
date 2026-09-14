using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System;
using System.Drawing;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace ShootRecorderPro.Native
{
    internal sealed class MainForm : Form
    {
        private const double DesignWidth = 1600.0;
        private const double DesignContentHeight = 957.0;
        private const double VerticalGutter = 12.0;
        private const double MinScale = 0.67;
        private const double MaxScale = 1.5;
        private readonly WebView2 browser = new WebView2();
        private readonly Timer resizeTimer = new Timer { Interval = 60 };

        internal MainForm()
        {
            Text = "Shoot Recorder C# 003";
            string initialUiPath = Environment.GetEnvironmentVariable("SHOOT_RECORDER_NATIVE_UI_PATH");
            if (String.IsNullOrWhiteSpace(initialUiPath)) initialUiPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "ui");
            using (var iconBitmap = new Bitmap(Path.Combine(initialUiPath, "icon-512.png")))
                Icon = Icon.FromHandle(iconBitmap.GetHicon());
            BackColor = Color.FromArgb(13, 15, 16);
            ClientSize = new Size(1600, 900);
            MinimumSize = new Size(1200, 675);
            StartPosition = FormStartPosition.CenterScreen;
            browser.Dock = DockStyle.Fill;
            Controls.Add(browser);
            resizeTimer.Tick += delegate { resizeTimer.Stop(); ApplyDisplayScale(); };
            Resize += delegate { ScheduleScale(); };
            Move += delegate { ScheduleScale(); };
            Shown += async delegate
            {
                try { await InitializeAsync(); }
                catch (Exception ex)
                {
                    string log = Environment.GetEnvironmentVariable("SHOOT_RECORDER_NATIVE_SMOKE_RESULT");
                    if (!String.IsNullOrWhiteSpace(log)) File.AppendAllText(log, "\nERROR: " + ex);
                    else MessageBox.Show(this, ex.Message, "Shoot Recorder Pro", MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
            };
        }

        private async Task InitializeAsync()
        {
            string smokePath = Environment.GetEnvironmentVariable("SHOOT_RECORDER_NATIVE_SMOKE_RESULT");
            if (!String.IsNullOrWhiteSpace(smokePath)) File.WriteAllText(smokePath, "START");
            string dataPath = Environment.GetEnvironmentVariable("SHOOT_RECORDER_NATIVE_DATA_PATH");
            if (String.IsNullOrWhiteSpace(dataPath))
                dataPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Shoot Recorder Pro", "Data", "WebView2");
            Directory.CreateDirectory(dataPath);
            browser.CreationProperties = new CoreWebView2CreationProperties { UserDataFolder = dataPath };
            if (!String.IsNullOrWhiteSpace(smokePath)) File.AppendAllText(smokePath, "\nENVIRONMENT");
            browser.CoreWebView2InitializationCompleted += delegate(object sender, CoreWebView2InitializationCompletedEventArgs args)
            {
                if (!String.IsNullOrWhiteSpace(smokePath)) File.AppendAllText(smokePath, "\nINITIALIZED=" + args.IsSuccess + (args.InitializationException == null ? "" : ": " + args.InitializationException));
            };
            await browser.EnsureCoreWebView2Async(null);
            if (!String.IsNullOrWhiteSpace(smokePath)) File.AppendAllText(smokePath, "\nWEBVIEW");
            if (browser.CoreWebView2 == null) throw new InvalidOperationException("WebView2 initialization completed without a CoreWebView2 instance.");
            browser.CoreWebView2.DownloadStarting += delegate(object sender, CoreWebView2DownloadStartingEventArgs args)
            {
                using (var dialog = new SaveFileDialog())
                {
                    dialog.Title = "Save Shoot Recorder JSON";
                    dialog.Filter = "JSON files (*.json)|*.json|All files (*.*)|*.*";
                    dialog.DefaultExt = "json";
                    dialog.AddExtension = true;
                    dialog.FileName = Path.GetFileName(args.ResultFilePath);
                    if (dialog.ShowDialog(this) == DialogResult.OK) args.ResultFilePath = dialog.FileName;
                    else args.Cancel = true;
                    args.Handled = true;
                }
            };
            browser.CoreWebView2.NavigationCompleted += delegate(object sender, CoreWebView2NavigationCompletedEventArgs args)
            {
                ApplyDisplayScale();
            };
            string uiPath = Environment.GetEnvironmentVariable("SHOOT_RECORDER_NATIVE_UI_PATH");
            if (String.IsNullOrWhiteSpace(uiPath)) uiPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "ui");
            browser.CoreWebView2.SetVirtualHostNameToFolderMapping(
                "app.shootrecorder.local",
                uiPath,
                CoreWebView2HostResourceAccessKind.Allow);
            browser.CoreWebView2.Navigate("https://app.shootrecorder.local/index.html");
            if (!String.IsNullOrWhiteSpace(smokePath))
            {
                await Task.Delay(2000);
                string result = await browser.ExecuteScriptAsync("JSON.stringify({title:document.title,chooser:!!document.getElementById('chooserView'),scriptLoaded:typeof openCategory==='function'})");
                File.WriteAllText(smokePath, result);
                Close();
            }
        }

        private void ScheduleScale()
        {
            resizeTimer.Stop();
            resizeTimer.Start();
        }

        private void ApplyDisplayScale()
        {
            if (browser.CoreWebView2 == null) return;
            double fitted = Math.Min(ClientSize.Width / DesignWidth, Math.Max(0, ClientSize.Height - VerticalGutter) / DesignContentHeight);
            browser.ZoomFactor = Math.Round(Math.Min(MaxScale, Math.Max(MinScale, fitted)), 3);
        }
    }
}
