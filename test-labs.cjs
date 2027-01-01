// Run node test-labs.cjs to check the simulated hosts without a browser.
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/linux-plus-labs.html', 'utf8')
const model = html.split('<script>')[1].split('const $=')[0]
const labs = require('node:vm').runInNewContext(model + '\nlabs', {}, {timeout:1000})

function test(id, steps) {
  const lab = labs.find(l => l.id === id)
  const state = {...lab.initial}
  const commands = lab.commands(state)
  const solved = () => lab.goals.every(([, check]) => check(state))
  assert.equal(solved(), false, id)
  for (const [command, expected] of steps) {
    assert.ok(Object.hasOwn(commands, command), command)
    commands[command]()
    assert.equal(solved(), expected, id + ' after ' + command)
  }
}
test('web', [['systemctl start nginx',false],['systemctl enable nginx',true],['systemctl stop nginx',false]])
test('web', [['systemctl enable --now nginx',true]])
test('report', [['chmod 770 /srv/jobs',false],['chmod 750 /srv/jobs',true]])
test('report', [['chmod g+x /srv/jobs',true]])
test('disk', [['systemctl stop collector',false],['systemctl start collector',true]])
test('disk', [['systemctl restart collector',true]])
test('network', [
  ["sed -i '/ localhost$/d' /etc/hosts",false],
  ["sed -i '/ api[.]example[.]test$/d' /etc/hosts",false],
  ["echo '127.0.0.1 localhost' >> /etc/hosts",true]
])
test('timer', [
  ['systemctl restart archive.timer',false],
  ['systemctl daemon-reload',false],
  ['systemctl enable archive.timer',true]
])
test('timer', [['systemctl stop archive.timer',false],['systemctl enable --now archive.timer',true]])
test('report', [['chmod g=rx /srv/jobs',true]])
console.log('All incident checks passed.')
