/* Run node build-flashcards.cjs after changing the quiz bank. No runtime dependencies. */
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const page = path.join(__dirname, 'linux-plus-flashcards.html')
const quiz = fs.readFileSync(path.join(__dirname, 'linux-plus.html'), 'utf8')
const extract = (from, to) => {
  const a = quiz.indexOf(from), b = quiz.indexOf(to, a)
  if (a < 0 || b < 0) throw Error('Missing bank boundary ' + from)
  return quiz.slice(a,b)
}
const { Q, TOPICS, DOMAINS, GUIDES } = vm.runInNewContext(
  extract('const Q =', '// ── Hands-on labs') + extract('const DOMAINS =', 'const BY =') +
  '({Q, TOPICS, DOMAINS, GUIDES})', {}, {timeout:1000})
// Skip questions that depend on seeing the choices. Keep original IDs for saved reviews.
const needsChoices = /following|which of|\bNOT\b|which (one|option|choice|statement)|these (commands|files|tools)|which is (true|false)|which .*correctly|which .*below|which .*valid|which .*incorrect|which .*example|which .*syntax|all except|least likely/i
// These compare choices too, but no pattern above catches them.
const skip = ['443','1.7-10','4.5-10','5.1-15']
const recall = {
  '1.6-06': {q:'How would you create an xz-compressed tar archive of `/etc` named `etc.tar.xz`?',
    x:'The `c` flag creates an archive, `J` selects xz and `f` takes the archive filename.'},
  '4.1-09': {q:'Which three OpenTofu commands initialize a new project, preview changes and then deploy them, in order?'},
  '2.4-12': {q:'Which transport and default port does IMAP use for implicit TLS?'}
}
const cards = Q.filter(q => !q.n && !needsChoices.test(q.q) && !skip.includes(q.id))
  .map(({id,o,q,l,e,k,c,x,m}) => ({id,o,q,l,e,k,a:c[0],x,m,...recall[id]}))
if (new Set(cards.map(c => c.id)).size !== cards.length ||
    cards.some(c => !TOPICS[c.o] || !c.a || !c.q || !c.x) ||
    Object.keys(TOPICS).some(o => !cards.some(c => c.o === o))) throw Error('Check card coverage')
const onCard = new Set(cards.map(c => c.id))
const guides = GUIDES.map(({id,t,qs}) => ({id, t, qs:qs.filter(q => onCard.has(q))}))
const data = [DOMAINS,TOPICS,cards,guides].map(x => JSON.stringify(x).replaceAll('<','\\u003c').replaceAll('},{','},\n{'))
const html = fs.readFileSync(page,'utf8')
const block = /\/\* bank \*\/[\s\S]*?\/\* end bank \*\//
if(!block.test(html)) throw Error('Missing bank markers')
fs.writeFileSync(page, html.replace(block, () => '/* bank */\nconst [domains,topics,cards,guides] = [\n'+data.join(',\n')+'\n];\n/* end bank */'))
console.log(cards.length, 'cards across', Object.keys(TOPICS).length, 'objectives')
