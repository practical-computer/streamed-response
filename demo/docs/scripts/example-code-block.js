document.querySelectorAll("pre code.example").forEach(exampleElement => {
  const container = exampleElement.parentElement
  const language = [...exampleElement.classList].find((x) => x.startsWith("language") )?.replace("language-", "")

  var codeHighlighter = document.createElement(`wa-code-highlighter`)
  codeHighlighter.setAttribute(`language`, language)
  codeHighlighter.textContent = exampleElement.textContent

  container.replaceWith(codeHighlighter)
})
