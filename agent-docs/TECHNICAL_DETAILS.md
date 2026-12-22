This project is developed in next.js. It has no database.
Yarn is used as the package manager, only use yarn for package management
Frontend design library is shadcn. And no other library for ui is to be added.
Husky is set up for git hooks
Auto formatting of code is done to remove the headache of formatting from AI, plus keeps the code clean and no whitespace incompatability.
Make sure the build happens before responding back.

## Where things are kept

- Cart, saved build, demo account, reviews and past orders are in the visitor's localStorage, through `common/utils/browser-store`.
- Catalogue filters are in the address bar, so a filtered page can be shared.
- Order totals are recalculated from the catalogue in `checkout/backend/create-order`. Prices sent by a browser are never trusted.
- The WhatsApp number is the `NEXT_PUBLIC_WHATSAPP_NUMBER` environment variable. Do not commit it.
- Product photos are free-licence photos from Pexels, in `public/products` and mapped in `common/constants/product-photos.ts`. The file name is the Pexels photo number. Do not add photos from other stores or manufacturers without written permission.
- Colours are the variables in `app/globals.css`, with a light and a `.dark` set. Use those names instead of fixed colours so both themes keep working.
- Every page sets its title, description, canonical link and link preview through `common/utils/create-page-metadata.function.ts`. Keep titles under about 60 characters.
- WebMCP tools are in `agent-tools/frontend/agent-tools`. The API is a draft that changes often: only `tool-registry.function.ts` should know the browser's version of it. Tools reuse the same functions as the pages. Never add a tool that places an order or sends personal details.
- Search engines are told not to index the site unless `ALLOW_SEARCH_INDEXING` is `true`, because it is a demo with made-up prices.
