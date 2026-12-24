import { MIMEType } from "."
import { tagName } from "./stream-target"


function isStreamTargetElement(element) {
  return element?.tagName == tagName.toUpperCase()
}

function getStreamTargetFromID(id) {
  const target = document.getElementById(id)
  if (isStreamTargetElement(target)) {
    return target
  } else {
    return null
  }
}

function getStreamTargetFromElement(element) {
  let target

  if (element.dataset.streamTarget == undefined) {
    if (element.form) {
      return getStreamTargetFromElement(element.form)
    }
    return null;
  }

  target = (
    getStreamTargetFromID(element.dataset.streamTarget) ||
    element.closest(tagName)
  )

  if (isStreamTargetElement(target)) {
    return target
  } else {
    return null
  }
}

async function fetchStreamedResponse(navigationEvent, streamTarget) {
  const formData = navigationEvent.formData
  let method

  if (formData) {
    method = "POST"
  } else {
    method = "GET"
  }

  navigationEvent.intercept({
    scroll: "manual",
    async precommitHandler(controller) {
      try {
        const response = await fetch(navigationEvent.destination.url, {
          headers: { "Accept": MIMEType },
          method: method,
          body: formData,
          signal: navigationEvent.signal
        })

        await response.textStream().pipeTo(streamTarget.streamAppendHTMLUnsafe())
      } catch (error) {
        console.error(error);
        throw error;
      } finally {
        // we attempted a fetch, so we should have the controller "redirect back" to the current entry, as a replace event
        controller.redirect(navigation.currentEntry.url, {
          state: "streamed-response",
          history: "replace"
        })
      }
    },

    // async handler() {
    //   const newHTML = `<p>This is a new paragraph</p>
    //                    <script src=script.js></script>`;
    //   console.debug(target)
    //   streamTarget.setHTMLUnsafe(newHTML, {runScripts: true});
    // }
  })
}

const handler = async function (event) {
  if (!event.canIntercept) { return }
  if (event.navigationType != `push`) { return }
  if (event.downloadRequest || event.hashChange) { return }

  const sourceElement = event.sourceElement
  let target

  if (sourceElement) {
    target = getStreamTargetFromElement(sourceElement)
    if(!target) { return }
  } else {
    if (!event.info.streamTarget) { return }
    target = getStreamTargetFromID(event.info.streamTarget)
  }

  await fetchStreamedResponse(event, target)
}

navigation.addEventListener(`navigate`, handler)
