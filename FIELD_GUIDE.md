# Shoot Recorder Pro Field Guide

Shoot Recorder Pro stores records and images locally in the browser. Every record includes a stable category identifier and data version. **Shoot/Wedding Title** is required in every category; all other fields are optional and default to blank unless stated. Number fields accept zero or positive values, date and time fields use the device's native controls, notes allow 1,000 characters, and each record accepts four compressed images.

Common dropdowns used below:

- **Yes/No:** Yes, No (default No)
- **Paid:** No, Part Paid, Paid (default No)
- **Edit Status:** Unedited, Selected, Editing, Retouching, Completed (default Unedited)
- **Delivery Status:** Not Delivered, Preview Delivered, Part Delivered, Fully Delivered (default Not Delivered)
- **Backup Status:** Not Backed Up, One Backup, Two Backups, Archived (default Not Backed Up)

## Model (`model`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text; recognisable shoot name |
| Client; Studio; Location; Model No.; Model Name; Set No.; Styles | Text |
| Date | Date |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Release; ID Photo; Content Share | Yes/No dropdown |
| Paid | Paid dropdown |
| Amount | Number (currency) |
| Camera / Video Camera; Camera Name; Lighting Setup; Lighting Name | Text |
| Shoot Status | Edit Status options |
| Client Delivery Status | Delivery Status options |
| Shoot Notes | Text, maximum 1,000 characters |
| Shoot Images | Up to four local images |

## Wedding (`wedding`)

| Visible fields | Type and behaviour |
|---|---|
| Wedding Title | Required text; recognisable job name |
| Couple / Client; Venue; Ceremony; Booking No.; Couple Names | Text |
| Wedding Date | Date |
| Package | Dropdown: Ceremony Only, Half Day, Full Day, Custom |
| Coverage | Dropdown: Preparations, Ceremony, Reception, Full Day, Custom |
| Total Images; Total Videos | Number |
| Start Time; End Time | Time |
| Paid; Amount | Paid dropdown; currency number |
| Primary Camera; Backup Camera; Lighting Setup; Audio Recorder | Text |
| Edit Status | Common Edit Status dropdown |
| Gallery Delivery | Dropdown: Not Delivered, Preview Delivered, Fully Delivered |
| Preview Shared | Yes/No dropdown |
| Contract | Dropdown: Not Received, Received, Signed |
| Wedding Schedule | Dropdown: Not Received, Received, Confirmed, Updated |
| Wedding Notes; Wedding Images | Notes text; up to four images |

## Landscape (`landscape`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Project; Area; Location; Location No. | Text |
| Date | Date |
| Subject | Dropdown: Mountains, Woodland, Coast, Waterfall, Countryside, Cityscape, Architecture, Other |
| Shoot Type | Dropdown: Sunrise, Sunset, Seascape, Long Exposure, Panorama, Astrophotography, General |
| Conditions | Dropdown: Clear, Partly Cloudy, Overcast, Rain, Snow, Fog, Stormy, Mixed |
| Total Images; Total Videos; Cost | Number |
| Start Time; End Time | Time |
| Successful | Dropdown: Yes, Partly, No |
| Camera; Lens; Tripod / Support | Text |
| Filters | Dropdown: None, Polariser, ND, Graduated ND, Multiple |
| Edit Status; Backup Status | Common dropdowns |
| Golden Hour; GPS Saved | Yes/No dropdown |
| Permit | Dropdown: Not Required, Approved, Pending, N/A |
| Shoot Notes; Shoot Images | Notes text; up to four images |

## Street & Night (`street-night`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Project; Area; Location; Shoot No. | Text |
| Date | Date |
| Shoot Type | Dropdown: Street, Night, Street & Night |
| Subject | Dropdown: People, Architecture, Transport, Signs, Nightlife, Urban Details, Documentary, Other |
| Conditions | Dropdown: Daylight, Dusk, Night, Rain, Fog, Busy, Quiet, Mixed |
| Total Images; Total Videos; Cost | Number |
| Start Time; End Time | Time |
| Permission | Dropdown: Not Required, Obtained, Restricted, N/A |
| Camera; Lens; ISO Range | Text |
| Support | Dropdown: Handheld, Tripod, Monopod, Gimbal |
| Edit Status; Backup Status | Common dropdowns |
| Low Light; Flash Used; GPS Saved | Yes/No dropdown |
| Shoot Notes; Shoot Images | Notes text; up to four images |

## Wildlife (`wildlife`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Project; Location; Session No.; Species | Text. Location data remains local and is only included in user-created backups. |
| Date | Date |
| Habitat | Dropdown: Woodland, Wetland, Grassland, Coast, Mountain, Urban, Garden, Other |
| Subject Type | Dropdown: Bird, Mammal, Insect, Reptile, Amphibian, Marine, Other |
| Conditions | Dropdown: Clear, Overcast, Rain, Snow, Fog, Windy, Mixed |
| Total Images; Total Videos; Cost | Number |
| Start Time; End Time | Time |
| Sighted | Dropdown: Yes, Briefly, No |
| Camera; Lens | Text |
| Support | Dropdown: Handheld, Tripod, Monopod, Beanbag, Gimbal Head |
| Hide / Camouflage | Dropdown: None, Permanent Hide, Portable Hide, Camouflage Clothing, Vehicle |
| Edit Status; Backup Status | Common dropdowns |
| Behaviour Logged; GPS Saved | Yes/No dropdown |
| Permit | Dropdown: Not Required, Approved, Pending, N/A |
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
| Remote Camera | Dropdown: None, Goal Camera, Trackside Camera, Overhead Camera, Custom |
| Accreditation | Dropdown: Not Required, Pending, Approved, Refused |
| Usage Rights | Dropdown: Not Agreed, Editorial, Commercial, Full Rights, Restricted |
| Result Logged | Yes/No dropdown |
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
| Retouching | Dropdown: Not Required, Required, In Progress, Completed |
| Cut-outs | Dropdown: No, Required, Completed |
| Usage Rights | Dropdown: Not Agreed, Web, Print, Advertising, Full Rights, Restricted |
| Product Notes; Product Images | Notes text; up to four images |

## Property (`property`)

| Visible fields | Type and behaviour |
|---|---|
| Shoot Title | Required text |
| Client / Agent; Address; Job No.; Contact | Text |
| Date | Date |
| Property Type | Dropdown: House, Flat, Commercial, Retail, Office, Industrial, Land, Other |
| Shoot Package | Dropdown: Photography Only, Photography & Video, Full Property Package, Custom |
| Occupancy | Dropdown: Vacant, Owner Occupied, Tenant Occupied, Staged |
| Total Images; Total Videos; Amount | Number |
| Start Time; End Time | Time |
| Paid; Edit Status; Delivery Status | Common dropdowns |
| Camera; Lens; Lighting | Text |
| Support | Dropdown: Handheld, Tripod, Gimbal |
| Floor Plan | Dropdown: Not Required, Required, Supplied, Completed |
| Drone Used | Dropdown: No, Planned, Completed |
| Permission | Dropdown: Not Required, Confirmed, Pending |
| Property Notes; Property Images | Notes text; up to four images |

## Compatibility and category behaviour

- Loading or importing a record automatically opens/displays its saved category.
- Older records without a category are treated as Model records. Unknown older properties are retained in the stored record and exported again.
- Changing category starts a clean form, so values cannot leak between categories.
- Wildlife location information is not sent anywhere by the application.
