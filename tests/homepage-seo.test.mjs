import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const html = readFileSync(new URL('index.html', root), 'utf8')
const title = 'Forklift Pedestrian Detection System | AI Camera | ITkasta'
const description = 'Detect pedestrians around forklifts without wearable tags. Configure warning zones and operator alerts; optional stop integration follows an engineering assessment.'

const attributes = (tag) => Object.fromEntries(
  [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]]),
)
const text = (markup) => markup.replace(/<[^>]*>/g, '').trim()
const section = (id) => {
  const match = html.match(new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</section>`))
  assert.ok(match, `Missing section: ${id}`)
  return match[1]
}
const metadata = (key) => {
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => attributes(match[0]))
  const matching = tags.filter((tag) => tag.name === key || tag.property === key)
  assert.equal(matching.length, 1, `Expected exactly one ${key}`)
  return matching[0].content
}

test('search and social metadata use the approved title and description', () => {
  const titles = [...html.matchAll(/<title>(.*?)<\/title>/g)]
  assert.equal(titles.length, 1)
  assert.equal(titles[0][1], title)
  for (const key of ['og:title', 'twitter:title']) assert.equal(metadata(key), title)
  for (const key of ['description', 'og:description', 'twitter:description']) {
    assert.equal(metadata(key), description)
  }
  assert.match(metadata('robots'), /\bindex\b/)
  assert.doesNotMatch(metadata('robots'), /noindex/)
  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)]
    .map((match) => attributes(match[0])).filter((tag) => tag.rel === 'canonical')
  assert.deepEqual(canonicals.map((tag) => tag.href), ['https://itkasta.com/'])
})

test('the only H1 and the hero copy match the English brief', () => {
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/g)]
  assert.deepEqual(headings.map((match) => text(match[1])), ['AI Forklift Pedestrian Detection System'])
  assert.ok(html.includes('AI PEDESTRIAN DETECTION CAMERA FOR FORKLIFTS AND INDUSTRIAL VEHICLES'))
  assert.ok(html.includes('Detect people in configured danger zones around your forklifts without wearable tags. The camera alerts the operator and can provide an output for stop-system integration where the vehicle circuit and site risk assessment allow it.'))
  assert.match(html, /<html lang="en">/)
  assert.doesNotMatch(html, /[\u0400-\u04ff]/u)
})

test('WebPage and Service descriptions agree with visible SEO metadata', () => {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  assert.equal(scripts.length, 1)
  const graph = JSON.parse(scripts[0][1])['@graph']
  assert.equal(graph.find((item) => item['@type'] === 'WebPage').name, title)
  for (const type of ['WebPage', 'Service']) {
    assert.equal(graph.find((item) => item['@type'] === type).description, description)
  }
})

test('the existing risk section uses the approved introduction', () => {
  assert.ok(section('system').includes('The camera detects people in configured warning and critical zones around the vehicle. It alerts the operator as risk develops and can send an alarm output to approved safety logic. Camera placement and zone setup are selected for each forklift and route.'))
  assert.equal((section('system').match(/class="workflow-step"/g) || []).length, 4)
})

test('configuration follows Deployment, preserves its five cards and precedes Operational value', () => {
  const deployment = section('deployment')
  const headings = [...deployment.matchAll(/<h3>(.*?)<\/h3>/g)].map((match) => match[1])
  assert.deepEqual(headings, [
    '1 to 4 cameras', 'Visual and audible alerts', 'Industrial installation',
    'Engineering-led integration', 'Harsh-environment hardware',
  ])
  const configuration = section('configuration')
  for (const copy of [
    'System configuration and operating limits',
    'Camera coverage is planned for the vehicle and the route. Start with one high-risk direction, then add cameras for rear, side or front blind spots where needed. Final positions, monitor placement, wiring and warning zones are agreed after an on-site review.',
    'Warning and stop integration',
    'Visual and audible alerts warn the operator when a person enters a configured risk zone. The system can provide an alarm output for stop-system integration, but stopping behaviour depends on the vehicle control circuit and a safety assessment.',
    'What the system does not replace',
    'The camera adds a detection layer. It does not replace pedestrian segregation, traffic rules, operator training or a site risk assessment. Detection depends on camera visibility, installation and zone calibration.',
  ]) assert.ok(configuration.includes(copy), `Missing approved configuration copy: ${copy}`)
  assert.ok(html.indexOf('id="deployment"') < html.indexOf('id="configuration"'))
  assert.ok(html.indexOf('id="configuration"') < html.indexOf('>Operational value<'))
})

test('the trial installation copy leads directly to the contact form', () => {
  assert.ok(html.includes('A trial installation starts with one forklift, one high-risk route and clearly defined warning or stopping behaviour.'))
  assert.ok(html.includes('For a trial installation, select one forklift and one high-risk route. Share the vehicle type, operating area, main blind spot and required warning behaviour. We will review camera positions, warning zones and whether stop-system integration can be assessed for that vehicle.'))
  assert.match(html, /<a class="text-link" href="#contact">Discuss a trial installation of our forklift safety camera →<\/a>/)
  assert.doesNotMatch(html, /Review deployment options|A practical pilot starts/)
})

test('form copy changes without changing delivery or field requirements', () => {
  const contact = section('contact')
  assert.ok(contact.includes('Tell us the vehicle type, operating area, main blind spot and whether you need an operator warning or an assessment of stop-system integration. We will use this to plan a focused technical discussion.'))
  const form = attributes(contact.match(/<form\b[^>]*>/)[0])
  assert.equal(form.action, 'https://formspree.io/f/xyeypeab')
  assert.equal(form.method, 'POST')
  assert.equal(form['data-success-message'], 'Thank you. We received your request and will reply by email.')
  const controls = [...contact.matchAll(/<(?:input|textarea)\b[^>]*>/g)].map((match) => attributes(match[0]))
  assert.deepEqual(controls.map((control) => control.name), [
    '_subject', 'locale', 'source', '_gotcha', 'name', 'company', 'email', 'message', 'privacy-consent',
  ])
  const byName = Object.fromEntries(controls.map((control) => [control.name, control]))
  assert.equal(byName._subject.value, 'New ITkasta.com demo request — EN')
  assert.equal(byName.locale.value, 'en')
  assert.equal(byName.source.value, 'itkasta.com AI camera landing')
  assert.equal(byName._gotcha.tabindex, '-1')
  assert.equal(byName.email.type, 'email')
  assert.equal(byName['privacy-consent'].value, 'accepted')
  assert.deepEqual(controls.filter((control) => 'required' in control).map((control) => control.name), [
    'name', 'company', 'email', 'privacy-consent',
  ])
  assert.equal(byName.message.placeholder, 'Example: counterbalance forklift, loading-dock blind spot, operator warning required.')
  assert.match(contact, /<span data-submit-label="">Request a demo<\/span>/)
})

test('internal anchors, linked local files and locale routes still resolve', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])
  assert.equal(new Set(ids).size, ids.length, 'Duplicate element IDs')
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = match[1]
    if (target.startsWith('#')) assert.ok(ids.includes(target.slice(1)), `Missing anchor: ${target}`)
    if (target.startsWith('/')) {
      const url = new URL(target, 'https://itkasta.com')
      const pathname = url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname
      assert.ok(existsSync(fileURLToPath(new URL(`.${pathname}`, root))), `Missing local file: ${target}`)
    }
  }
  const alternates = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => attributes(match[0]))
    .filter((tag) => tag.rel === 'alternate')
  assert.deepEqual(alternates.map((tag) => tag.hreflang), ['en', 'de', 'fr', 'es', 'it', 'pl', 'nl', 'pt', 'x-default'])
})
