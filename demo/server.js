// Express App
import nunjucks from 'nunjucks'
import express from 'express'
import multer from "multer"

import { MIMEType } from "../src/index.js"

const app = express()
const port = 3000

app.use(express.static('_site'))
nunjucks.configure('demo/views', {
    autoescape: true,
    express: app
})
app.set("views", "demo/views")
app.set('view engine', 'njk')

app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
const multipartEncoding = multer().none()

const isStreamedResponse = (req) => {
  req.accepts([MIMEType, "html"]) == MIMEType
}

app.all("/example-streamed-response", (req, res) => {
  const name = req.body?.name || req.query?.name
  res.render("example-streamed-response", {name: name, timestamp: Temporal.Now.plainDateTimeISO()})
})

app.listen(port, () => {
  console.log(`Demo app listening on http://localhost:${port}`)
});
