# Mintgo website and admin panel

**On this computer:** double-click `start-mintgo.bat`. The admin panel opens at http://localhost:3000/admin/ and the website is at http://localhost:3000. The first time, the black window shows a setup code. Enter it and choose a password. Keep the window open while you work.

**Going live:** the host must run Node.js 18 or newer, with HTTPS and permanent storage.

- Start command: `npm start`. Run `npm install` once first.
- `PORT`: usually set by the host.
- `DATA_DIR`: a folder outside the website folder that is kept between deployments. Prices, photos, requests and the password are stored there. If it is wiped, they are lost.
- `SETUP_CODE`: choose your own code for the first sign-in.
- Run one copy of the server only, and back up `DATA_DIR` regularly. It holds customer phone numbers, so keep it private.

**Forgot the password:** stop the server, delete `admin.json` from the data folder, start again and use the new setup code.

## Search engines

Every page has its own title, description, canonical address and share picture (`assets/share.jpg`). The rules for search engines are in `robots.txt`. The server also makes `/sitemap.xml`, adds structured data, and updates them when you change prices, questions, contact details or articles in the admin panel.

- `SITE_URL`: the public address, `https://mintgo.in` unless you change it. Use the exact version you choose, with or without `www`, and redirect the other one to it at the host.
- After launch, add the domain in Google Search Console, verify it, and submit `https://mintgo.in/sitemap.xml`.

## AI chat

The mascot chat answers from the website's own packages, services, areas and FAQs, so it stays in step with the admin panel.

- **Without a key** it uses built-in answers and costs nothing.
- **With a key** it uses Claude. Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY`, or on your own computer run `ant auth login`. Restart the server afterwards. On a host, set it as an environment variable.
- Each visitor can send 20 messages in 10 minutes. `CHAT_DAILY` limits AI answers for the whole day. Also set a monthly spend limit in the Claude Console.

## WhatsApp alerts

Each booking, society request and message can be sent to the owner's WhatsApp as it arrives. Every request is also saved in the admin panel, so nothing is lost if WhatsApp has a problem. It uses Meta's official WhatsApp Cloud API.

1. At https://developers.facebook.com create a business app and add WhatsApp. To start quickly, use the test number Meta creates for you and add the owner's number as a recipient. For the long term, add your own sending number: one that is not in use in the WhatsApp app. Copy its **Phone number ID**.
2. In WhatsApp Manager, create a message template. Name: `mintgo_new_request`. Category: Utility. Language: English (`en`). Variable type: Number. Body, exactly:

   ```
   New customer requirement from the Mintgo website.

   Type: {{1}}
   Name: {{2}}
   Phone: {{3}}
   Details: {{4}}
   Reference: {{5}}

   Please call the customer and update the request in the admin panel.
   ```

   Wait until Meta approves it.
3. In Business Settings, create a system user, give it the app and the WhatsApp account, and make a permanent token with `whatsapp_business_messaging`.
4. Set `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID` and `WHATSAPP_OWNER` in `.env` or at the host, and restart. If the template has another name or language, also set `WHATSAPP_TEMPLATE` or `WHATSAPP_LANG`.
5. In the admin panel open Contact details and press **Send a test message**.

Meta may charge for each message, so add a payment method. A request whose alert failed is marked in the admin panel, and the reason is in the server window. "Sent" means WhatsApp accepted it, not that the phone has received it.

Without these settings, customers see a **Send on WhatsApp** button after booking, if the WhatsApp number is filled in under Contact details. WhatsApp also opens by itself with their details written, and they press send.

## Photo credits

Stock photos, free to use (CC0), as listed on their pages. Replace them with real Mintgo photos when you have them.

- `ph-exterior.webp`: https://www.rawpixel.com/image/6040328/car-headlight-free-public-domain-cc0-photo
- `ph-wipe.webp`: https://www.rawpixel.com/image/5921412/photo-image-lights-public-domain-interior
- `ph-seats.webp`: https://stocksnap.io/photo/car-vehicle-RBWX63THW6
- `ph-basement.webp`: https://www.rawpixel.com/image/6037346/car-parking-free-public-domain-cc0-photo
- `ph-basement2.webp`: https://www.rawpixel.com/image/5920470/free-public-domain-cc0-photo
- `ph-ev.webp`: https://www.rawpixel.com/image/6020562/photo-image-public-domain-space-free
- `ph-tread.webp`: https://www.rawpixel.com/image/6035214/car-tyre-free-public-domain-cc0-photo
- `ph-sunrise.webp`: https://www.rawpixel.com/image/8732200/photo-image-sunset-public-domain
- `ph-wheel.webp`: https://www.rawpixel.com/image/560254/vintage-white-car-close
- `ph-light.webp`: https://stocksnap.io/photo/auto-headlight-KEPSFKGIL9
- `ph-city.webp`: https://stocksnap.io/photo/car-vehicle-V5C4RSMYXM
- `ph-rain2.webp`: https://wordpress.org/photos/photo/51568d3c6c/
- `ph-bmw.webp`: https://www.rawpixel.com/image/6041541/car-headlight-free-public-domain-cc0-photo

## Speed

- The server sends each page complete (header, footer, styles and main text), compressed, so the first screen shows before any script runs.
- Fonts are in `assets/fonts`. Nothing loads from Google.
- Photos have a smaller `-s.webp` copy for phones. Use `.webp` for new photos.
- Browsers keep images, fonts and scripts for one year. The `?v=` part of each address changes by itself when a file changes, so visitors always get the new one.
- `assets/js/frame.js` holds the header, menu and footer. `assets/js/boot.js` starts the scripts after the first screen.
- Distance to the server matters most for a first visit. Host it in India (Mumbai) or put a CDN in front.

## Opening film

- `assets/js/intro.js` plays the film on the home page once for each visit, then the logo opens onto the website. Open `/?intro` to see it again.
- `assets/film.mp4` is for laptops and `assets/film-tall.mp4` is for phones. `film.webp` and `film-tall.webp` are their first pictures.
- To switch the film off, remove the `intro.js` line from `index.html`.
- Credits: car model "Car Concept" by Darmstadt Graphics Group and Eric Chadwick, based on a public domain model by Unity Fan, CC BY 4.0, changed for this film (https://github.com/KhronosGroup/glTF-Sample-Assets). Garage light and concrete from Poly Haven, CC0.
