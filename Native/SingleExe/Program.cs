using System; using System.IO; using System.IO.Compression; using System.Reflection; using System.Runtime.InteropServices; using System.Windows.Forms;
namespace ShootRecorderPro.Native {
 internal static class SingleExeProgram {
  [DllImport("kernel32",SetLastError=true,CharSet=CharSet.Unicode)] static extern bool SetDllDirectory(string path);
  [STAThread] static void Main() {
   try {
    AppDomain.CurrentDomain.AssemblyResolve += Resolve;
    string root=Environment.GetEnvironmentVariable("SHOOT_RECORDER_NATIVE_INSTALL_PATH");
    if(String.IsNullOrWhiteSpace(root)) root=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Shoot Recorder Pro","Native","1.0.3");
   Directory.CreateDirectory(root); string loader=Path.Combine(root,"WebView2Loader.dll"); Extract("ShootRecorderPro.SingleExe.WebView2Loader.dll",loader); ExtractZip("ShootRecorderPro.SingleExe.ui.zip",root); SetDllDirectory(root);
    Environment.SetEnvironmentVariable("SHOOT_RECORDER_NATIVE_UI_PATH",Path.Combine(root,"ui")); RunApplication();
   } catch(Exception ex) {
    string log=Path.Combine(Path.GetTempPath(),"Shoot Recorder Pro startup error.txt"); try{File.WriteAllText(log,ex.ToString());}catch{}
    MessageBox.Show(ex.Message+"\n\nDetails: "+log,"Shoot Recorder C# 001 startup error",MessageBoxButtons.OK,MessageBoxIcon.Error);
   }
  }
  static void RunApplication(){Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);Application.Run(new MainForm());}
  static Assembly Resolve(object sender,ResolveEventArgs e) { string n=new AssemblyName(e.Name).Name; string r=n=="Microsoft.Web.WebView2.Core"?"ShootRecorderPro.SingleExe.Microsoft.Web.WebView2.Core.dll":n=="Microsoft.Web.WebView2.WinForms"?"ShootRecorderPro.SingleExe.Microsoft.Web.WebView2.WinForms.dll":null; if(r==null)return null; using(Stream s=Assembly.GetExecutingAssembly().GetManifestResourceStream(r)){byte[] b=new byte[s.Length];s.Read(b,0,b.Length);return Assembly.Load(b);} }
  static void Extract(string r,string p){using(Stream s=Assembly.GetExecutingAssembly().GetManifestResourceStream(r))using(FileStream f=new FileStream(p,FileMode.Create,FileAccess.Write,FileShare.Read))s.CopyTo(f);}
  static void ExtractZip(string r,string root){using(Stream s=Assembly.GetExecutingAssembly().GetManifestResourceStream(r))using(var z=new ZipArchive(s,ZipArchiveMode.Read))foreach(var e in z.Entries){string safe=Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar)+Path.DirectorySeparatorChar;string p=Path.GetFullPath(Path.Combine(safe,e.FullName.Replace('/',Path.DirectorySeparatorChar)));if(!p.StartsWith(safe,StringComparison.OrdinalIgnoreCase))throw new InvalidDataException();if(String.IsNullOrEmpty(e.Name)){Directory.CreateDirectory(p);continue;}Directory.CreateDirectory(Path.GetDirectoryName(p));using(Stream i=e.Open())using(FileStream o=new FileStream(p,FileMode.Create,FileAccess.Write,FileShare.Read))i.CopyTo(o);}}
 }
}
