# Landing page

`index.html` is the site's root page on GitHub Pages (next to `falcon-9/` and `super-heavy/`). It is plain
HTML with no build step: deploy `index.html` and `media/` to the root of the gh-pages branch.

## Background footage

All of it is real footage, used under free licences. The page's footer credits it.

**Falcon 9: `media/falcon-9.*`.** SpaceX's photos of the first droneship landing (CRS-8, 8 April 2016,
"Of Course I Still Love You"), released by SpaceX as CC0 (public domain) and kept under CC0 on Wikimedia
Commons: [Category:Falcon 9 Flight 23 landing](https://commons.wikimedia.org/wiki/Category:Falcon_9_Flight_23_landing).
Files used, renamed for `scripts/falcon-9-loop.py`:

| name | Commons file |
|---|---|
| aerial-approach | CRS-8 (25728668373).jpg |
| aerial-touchdown | Falcon 9 first stage landing on Droneship.jpg |
| deck1 … deck4 | CRS-8 first stage landing (26326603741), (25790039543), (26326588761), (26366878046).jpg |
| landed | CRS-8 first stage landing (26326628031).jpg |
| aerial-landed | CRS-8 (26239020092).jpg |

No freely licensed *video* of a droneship landing exists: SpaceX's own videos are not licensed for reuse
(its Flickr has been CC BY-NC since 2019), and re-uploads marked Creative Commons on YouTube are not the
uploader's to license.

**Super Heavy: `media/super-heavy.*`.** Starship Flight 5's booster catch, 13 October 2024, filmed by
Anne Toal:
[SpaceX Starship integrated flight test -5 - launch and catch - 13 October 2024.webm](https://commons.wikimedia.org/wiki/File:SpaceX_Starship_integrated_flight_test_-5_-_launch_and_catch_-_13_October_2024.webm),
CC BY 3.0 (licence reviewed on Commons, 15 May 2025). Cropped to a square and cut to the descent and catch:

    python3 landing/scripts/video-loop.py SRC.webm 35.5 13.5 690 360 720 landing/media/super-heavy 5.5

An alternative, public domain: the US Customs and Border Protection aerostat's close view of the same catch,
[IFT5 Aerostat.webm](https://commons.wikimedia.org/wiki/File:IFT5_Aerostat.webm) (grey, with the camera's
overlay): `video-loop.py SRC.webm 72 20 560 0 1080 OUT 12`.

## Share images and icon

`media/og.png`, `media/og-falcon-9.png` and `media/og-super-heavy.png` draw each deployed pilot's real recorded
flight (its calm-weather exam attempt) from the side. `scripts/flight-data.py` pulls the flights into
`og/flights.json`; `scripts/og.sh` renders `og/og.html` and the favicon PNGs with headless Chrome, using
installed fonts (Inter). Rerun both when a better pilot is deployed.
