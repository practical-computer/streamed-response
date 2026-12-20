// Builder
import { rolldown } from "rolldown"

const bundle = await rolldown({
  input: {
    "client": "demo/client.js",
    "polyfills": "demo/polyfills.js"
  },
})
await bundle.write({format: 'esm', dir: "demo/bundled"})

// Express App
import ejs from 'ejs'
import express from 'express'
import multer from "multer"

import { MIMEType } from "../src/index.js"

const app = express()
const port = 3000

app.use(express.static('demo/bundled'))
app.set("views", "demo/views")
app.set('view engine', 'ejs')

app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
const multipartEncoding = multer().none()

const isStreamedResponse = (req) => {
  req.accepts([MIMEType, "html"]) == MIMEType
}

const staticRoutes = {
  "/": "index",
  "/1-processing-instructions": "1-processing-instructions",
}

for (let [route, partial] of Object.entries(staticRoutes)) {
  app.get(route, (req, res) => { res.render(partial) })
}

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`)
});
