import { directory } from './directory'
import type { Component } from 'vue'

const examples = import.meta.glob<Component>('./examples/*.vue', {eager: true, import: 'default'})
const sources = import.meta.glob<string>('./examples/*.vue', {eager: true, query: '?raw', import: 'default'})

export const catalog = directory.map(item => {
  const { name, zh } = item
  const path = './examples/' + name + '.vue'
  return {
    name, zh, demo: examples[path], source: sources[path],
    get title() { return item.title },
    get description() { return item.description },
  }
})
