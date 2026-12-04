// lib dom: NodeList is iterable without dom.iterable
export const texts: string[] = []
for (const element of document.querySelectorAll('div')) {
  texts.push(element.textContent ?? '')
}

// lib es2025 in browser code
export const last = texts.findLast((text) => text.length > 0)
export const error = new Error('failed', { cause: last })
export const { promise, resolve } = Promise.withResolvers<string>()
