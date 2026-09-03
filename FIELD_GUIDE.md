# Shoot Recorder Pro Field Guide

Shoot Recorder Pro stores records and images locally in the browser. Every record includes a stable category identifier and data version. **Shoot/Wedding Title** is required in every category; all other fields are optional and default to blank unless stated. Number fields accept zero or positive values, dates use the shared Day/Month/Year picker, time fields accept HH:MM input, notes allow 1,000 characters, and each record accepts four compressed images that can be replaced individually.

Reusable text fields have a dropdown control. Type to search the saved values, use **+ Add** to keep a new value, select a saved value to reuse it, or use **×** to remove it from that field's list. Values entered in saved shoot records are remembered automatically. Related camera fields share one Camera list and related lighting fields share one Lighting list; other lists remain field-specific. Custom lists are included in JSON backups and restored during import.

Common dropdowns used below:

- **Yes/No:** Yes, No (default No)
- **Paid:** No, Part Paid, Paid (default No)
- **Edit Status:** Unedited, Selected, Editing, Retouching, Completed (default Unedited)
- **Delivery Status:** Not Delivered, Preview Delivered, Part Delivered, Fully Delivered (default Not Delivered)

## Model (`model`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text; shoot name |
| Client; Studio; Location; Model No.; Model Name; Set No.; Styles | Text |
| Date | Date |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Release; ID Photo; Content Share | Yes/No dropdown |
| Paid | Paid dropdown |
| Amount | Number (currency) |
| Camera / Video Camera; Lighting Setup | Text |
| Image Format | Dropdown: DNG, HEIF, JPG, RAW, RAW + JPG, TIFF |
| Shoot Status | Edit Status options |
| Client Delivery Status | Delivery Status options |
| Production layout | Three rows: Camera / Lighting / Image Format; Status / Delivery / Content; Release / ID Photo / Paid / Amount |
| Shoot Notes | Text, maximum 1,000 characters |
| Shoot Images | Up to four local images |
| Directory summary | Model, Client, Studio, Location, Style, Date only, in that order |

## Wedding (`wedding`)

| Visible fields | Type and behaviour |
|---|---|
| Wedding Title | Required text; job name |
| Couple / Client; Venue; Ceremony; Couple Names; Booking No. | Text |
| Wedding Date | Date |
| Package | Dropdown: Ceremony Only, Half Day, Full Day, Custom |
| Coverage | Dropdown: Preparations, Ceremony, Reception, Full Day, Custom |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Wedding layout | Times are in Production; Images/Videos share the Ceremony column; Paid/Amount share one Production column |
| Paid; Amount | Paid dropdown; currency number |
| Primary Camera; Backup Camera | Text |
| Image Format | Dropdown: DNG, HEIF, JPG, RAW, RAW + JPG, TIFF |
| Edit Status | Common Edit Status dropdown |
| Preview Shared | Yes/No dropdown |
| Contract | Dropdown: Not Received, Received, Signed |
| Wedding Schedule | Dropdown: Not Received, Received, Confirmed, Updated |
| Wedding Notes; Wedding Images | Notes text; up to four images |

## Landscape (`landscape`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Project; Area; Location | Text |
| Date | Date |
| Subject | Dropdown: Mountains, Woodland, Coast, Waterfall, Countryside, Cityscape, Architecture, Other |
| Shoot Type | Dropdown: Sunrise, Sunset, Seascape, Long Exposure, Panorama, Astrophotography, General |
| Conditions | Dropdown: Clear, Partly Cloudy, Overcast, Rain, Snow, Fog, Stormy, Mixed |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Camera; Lens | Text |
| Tripod / Support | Dropdown: Handheld, Tripod, Monopod, Gimbal |
| Filters | Dropdown: None, Polariser, ND, Graduated ND, Multiple |
| Image Format | Dropdown: DNG, HEIF, JPG, RAW, RAW + JPG, TIFF |
| Edit Status | Common dropdown |
| Golden Hour | Yes/No dropdown |
| Permit | Dropdown: Not Required, Approved, Pending, N/A |
| Cost | Currency number in Production |
| Shoot Notes; Shoot Images | Notes text; up to four images |

## Street & Night (`street-night`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Project; Area; Location | Text |
| Date | Date |
| Shoot Type | Dropdown: Street, Night, Street & Night |
| Subject | Dropdown: People, Architecture, Transport, Nightlife, Urban Details, Other |
| Conditions | Dropdown: Daylight, Dusk, Night, Rain, Fog, Busy, Quiet, Mixed |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Permission | Production dropdown: Not Required, Obtained, Restricted, N/A |
| Camera; Lens; ISO Range | Text |
| Support | Dropdown: Handheld, Tripod, Monopod, Gimbal |
| Image Format | Dropdown: DNG, HEIF, JPG, RAW, RAW + JPG, TIFF |
| Edit Status | Common dropdown |
| Flash Used; Long Exposure | Yes/No dropdown |
| Shoot Notes; Shoot Images | Notes text; up to four images |

## Wildlife (`wildlife`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Project; Location; Species | Text. Location data remains local and is only included in user-created backups. |
| Date | Date |
| Habitat | Dropdown: Woodland, Wetland, Grassland, Coast, Mountain, Urban, Garden, Other |
| Subject Type | Dropdown: Bird, Mammal, Insect, Reptile, Amphibian, Marine, Other; positioned before Species |
| Conditions | Dropdown: Clear, Overcast, Rain, Snow, Fog, Windy, Mixed |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Camera; Lens | Text |
| Support | Dropdown: Handheld, Tripod, Monopod, Beanbag, Gimbal Head |
| Hide / Camouflage | Dropdown: None, Permanent Hide, Portable Hide, Camouflage Clothing, Vehicle |
| Image Format | Dropdown: DNG, HEIF, JPG, RAW, RAW + JPG, TIFF |
| Edit Status | Common dropdown |
| Behaviour Logged | Yes/No dropdown |
| Permit | Dropdown: Not Required, Approved, Pending, N/A |
| Cost | Currency number in Production |
| Field Notes; Shoot Images | Notes text; up to four images |

## Sports (`sports`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Client / Publication; Venue; Job No.; Event / Match; Teams / Competitors | Text |
| Date | Date |
| Sport | Dropdown: Football, Rugby, Cricket, Athletics, Cycling, Motorsport, Tennis, Boxing, Swimming, Other |
| Coverage | Dropdown: Full Event, First Half, Second Half, Selected Period, Individual Competitor, Custom |
| Total Images; Total Videos; Amount | Number |
| Start Time; End Time | Time |
| Paid; Edit Status; Delivery Status | Common dropdowns |
| Camera; Lens | Text |
| Support | Dropdown: Handheld, Monopod, Tripod, Gimbal |
| Accreditation | Dropdown: Not Required, Pending, Approved, Refused |
| Usage Rights | Dropdown: Not Agreed, Editorial, Commercial, Full Rights, Restricted |
| Event Notes; Event Images | Notes text; up to four images |

## Product (`product`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Client / Brand; Studio; Product; Job No.; Product Code | Text |
| Date | Date |
| Shoot Type | Dropdown: Catalogue, E-commerce, Advertising, Packaging, Still Life, Lifestyle, 360-degree |
| Background | Dropdown: White, Black, Grey, Coloured, Transparent Required, Environmental, Custom |
| Total Images; Total Videos; Amount | Number |
| Start Time; End Time | Time |
| Paid; Edit Status; Delivery Status | Common dropdowns |
| Camera; Lens; Lighting Setup; Backdrop / Surface | Text |
| Usage Rights | Dropdown: Not Agreed, Web, Print, Advertising, Full Rights, Restricted |
| Product Notes; Product Images | Notes text; up to four images |

## Property (`property`)

| Visible fields | Type and behaviour |
|---|---|
| Client / Agent; Address; Job No.; Contact | Text |
| Date | Date |
| Property Type | Dropdown: House, Flat, Commercial, Retail, Office, Industrial, Land, Other |
| Shoot Package | Dropdown: Photography Only, Photography & Video, Full Property Package, Custom |
| Occupancy | Dropdown: Vacant, Owner Occupied, Tenant Occupied, Staged |
| Total Images; Total Videos; Amount | Number |
| Start Time; End Time | Time |
| Paid; Edit Status; Delivery Status | Common dropdowns |
| Camera; Lens; Lighting | Text |
| Floor Plan | Dropdown: Not Required, Required, Supplied, Completed |
| Drone Used | Dropdown: No, Planned, Completed |
| Property Notes; Property Images | Notes text; up to four images |

## Compatibility and category behaviour

- Loading or importing a record automatically opens/displays its saved category.
- Older records without a category are treated as Model records. Unknown older properties are retained in the stored record and exported again.
- Changing category starts a clean form, so values cannot leak between categories.
- Leaving or clearing a changed form before saving displays the **Shoot Not Saved** warning.
- Wildlife location information is not sent anywhere by the application.
