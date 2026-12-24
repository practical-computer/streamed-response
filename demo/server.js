// build docs before trying to load demo
import Eleventy from "@11ty/eleventy"

let elev = new Eleventy();
await elev.write();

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
  return req.accepts([MIMEType, "html"]) == MIMEType
}


const routes = {
  "/example-1": {
    target: "example-1",
    streaming: "example-replace-response",
    fallback: "example-fallback-response"
  },

  "/explicit-target": {
    target: "update-target",
    streaming: "example-replace-response",
    fallback: "example-fallback-response"
  },
}

for (let [route, options] of Object.entries(routes)) {
  app.all(route, (req, res) => {
    let partial
    if (isStreamedResponse(req)) {
      partial = options.streaming
    } else {
      partial = options.fallback
    }

    res.render(partial, { target: options.target, query: req.query, body: req.body, timestamp: Temporal.Now.plainDateTimeISO() })
  })
}

app.listen(port, () => {
  console.log(`Demo app listening on http://localhost:${port}`)
});
