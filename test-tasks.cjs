// Run node test-tasks.cjs to check the hands-on tasks and the typed commands without a browser.
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/linux-plus.html', 'utf8')
const part = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); assert.ok(i > 0 && j > i, a); return html.slice(i, j) }
const { TASKS, TYPE, TOPICS, sh, write, accepts, nudge } = require('node:vm').runInNewContext(
  part('const TOPICS =', 'const BY =') + part('// ── Practice terminal: reading commands', '// ── End of the practice terminal') +
  '({TASKS, TYPE, TOPICS, sh, write, accepts, nudge})', {}, { timeout: 5000 })

const E = (file, text) => ({ file, text })
function play(id, steps, want = true) {
  const t = TASKS.find(t => t.id === id); assert.ok(t, id)
  const s = JSON.parse(JSON.stringify(t.init)), met = () => t.goals.map(g => !!g[1](s))
  assert.ok(met().includes(false), id + ' is solved before it starts')
  const shown = steps.map(x => typeof x === 'string' ? sh(t, s, x).out : (write(t, s, x.file, x.text)?.err || ''))
  if (want) assert.deepEqual(met(), t.goals.map(() => true), id + '\n' + steps.map((x, i) => '# ' + (x.file || x) + '\n' + shown[i]).join('\n'))
  else assert.ok(met().includes(false), id + ' should not be solved by ' + JSON.stringify(steps))
  JSON.stringify(s)
  return shown
}
const no = (id, steps) => play(id, steps, false)

play('task-user', ['groupadd web', 'useradd -m -s /bin/bash -G web mia', 'id mia'])
play('task-user', ['sudo groupadd web', 'useradd --create-home --shell=/bin/bash mia', 'usermod -aG web mia'])
play('task-user', ['groupadd web && adduser mia', 'gpasswd -a mia web'])
no('task-user', ['useradd -m -s /bin/bash -G web mia'])
no('task-user', ['groupadd web', 'useradd -s /bin/bash -G web mia'])

play('task-share', ['chgrp dev /srv/team', 'chmod 2770 /srv/team', 'ls -ld /srv/team'])
play('task-share', ['cd /srv', 'chown :dev team', 'chmod g+rws,o= team'])
play('task-share', ['chown root:dev /srv/team', 'chmod 770 /srv/team', 'chmod g+s /srv/team'])
no('task-share', ['chgrp dev /srv/team', 'chmod 770 /srv/team'])
no('task-share', ['chmod 2777 /srv/team', 'chgrp dev /srv/team'])

const cron = '/var/spool/cron/root'
play('task-cron', [E(cron, '# m h\n30 2 * * 1-5 /usr/local/bin/backup.sh\n'), 'crontab -l'])
play('task-cron', ['(crontab -l)', E(cron, '30 02 * * Mon-Fri /usr/local/bin/backup.sh >/dev/null 2>&1')])
play('task-cron', ["echo '30 2 * * 1-5 /usr/local/bin/backup.sh' | crontab -"])
no('task-cron', [E(cron, '2 30 * * 1-5 /usr/local/bin/backup.sh')])
no('task-cron', [E(cron, '30 2 * * * /usr/local/bin/backup.sh')])
no('task-cron', [E(cron, '30 2 * * 1-5 backup.sh')])
assert.match(no('task-cron', [E(cron, '30 2 * * /usr/local/bin/backup.sh')])[0], /errors in crontab/)

play('task-lvm', ['lsblk', 'pvs; vgs; lvs', 'pvcreate /dev/sdb', 'vgextend vg_data /dev/sdb', 'lvextend -r -L +5G /dev/vg_data/lv_data', 'df -h /srv/data'])
play('task-lvm', ['vgextend vg_data /dev/sdb', 'lvextend -l +100%FREE /dev/mapper/vg_data-lv_data', 'resize2fs /dev/vg_data/lv_data'])
no('task-lvm', ['pvcreate /dev/sdb', 'vgextend vg_data /dev/sdb', 'lvextend -L +5G /dev/vg_data/lv_data'])
no('task-lvm', ['lvextend -r -L +5G /dev/vg_data/lv_data'])
no('task-lvm', ['pvcreate /dev/sdb', 'vgextend vg_data /dev/sdb', 'lvextend -r -L 5G /dev/vg_data/lv_data'])

const tab = 'UUID=1c2e-77aa / ext4 defaults 0 1\nUUID=90fd-13b0 /home ext4 defaults 0 2\n'
play('task-fstab', ['blkid /dev/sdc1', 'mkdir /backup', E('/etc/fstab', tab + 'UUID=5b7d-e204 /backup ext4 defaults 0 2\n'), 'mount -a', 'findmnt /backup'])
play('task-fstab', ['mkdir -p /backup', "echo 'UUID=5b7d-e204 /backup ext4 defaults 0 2' >> /etc/fstab", 'mount /backup', 'lsblk -f', 'df -h'])
no('task-fstab', ['mkdir /backup', 'mount /dev/sdc1 /backup'])
no('task-fstab', ['mkdir /backup', "echo 'UUID=5b7d-e204 /backup ext4 defaults 0 2' > /etc/fstab", 'mount -a'])
assert.match(no('task-fstab', [E('/etc/fstab', tab + 'UUID=5b7d-e204 /backup ext4 defaults 0 2'), 'mount -a'])[1], /does not exist/)
assert.match(no('task-fstab', ['mkdir /backup', E('/etc/fstab', tab + 'UUID=5b7d-e205 /backup ext4 defaults 0 2'), 'mount -a'])[2], /can't find UUID/)

play('task-net', ['nmcli con show', 'nmcli connection modify eth0 ipv4.addresses 10.0.5.20/24 ipv4.gateway 10.0.5.1 ipv4.dns 10.0.5.53 ipv4.method manual', 'nmcli connection up eth0', 'ip a', 'ip r'])
play('task-net', ['nmcli c m eth0 ipv4.addresses 10.0.5.20/24', 'nmcli c m eth0 ipv4.gateway 10.0.5.1', 'nmcli c m eth0 ipv4.method manual', 'nmcli c m eth0 ipv4.dns "10.0.5.53"', 'nmcli c up eth0'])
no('task-net', ['nmcli con mod eth0 ipv4.addresses 10.0.5.20/24 ipv4.gateway 10.0.5.1 ipv4.dns 10.0.5.53 ipv4.method manual'])
no('task-net', ['nmcli con mod eth0 ipv4.addresses 10.0.5.20/24 ipv4.gateway 10.0.5.1 ipv4.dns 10.0.5.53', 'nmcli con up eth0'])

play('task-fw', ['firewall-cmd --list-all', 'firewall-cmd --permanent --add-service=https', 'firewall-cmd --reload'])
play('task-fw', ['firewall-cmd --add-port=443/tcp', 'firewall-cmd --runtime-to-permanent'])
play('task-fw', ['firewall-cmd --zone=public --add-service https --permanent', 'firewall-cmd --add-service=https'])
no('task-fw', ['firewall-cmd --add-service=https'])
no('task-fw', ['firewall-cmd --permanent --add-service=https'])
no('task-fw', ['firewall-cmd --permanent --add-service=https', 'firewall-cmd --permanent --add-service=http', 'firewall-cmd --reload'])

const cfg = '/etc/ssh/sshd_config'
play('task-ssh', ["sed -i 's/^PermitRootLogin yes/PermitRootLogin no/' " + cfg, "sed -i 's/^PasswordAuthentication yes/PasswordAuthentication no/' " + cfg, 'sshd -t', 'systemctl reload sshd', 'sshd -T | grep -i permitroot'])
play('task-ssh', [E(cfg, 'Port 22\nPermitRootLogin no\nPasswordAuthentication no\n'), 'sshd -t && systemctl restart sshd'])
no('task-ssh', [E(cfg, 'Port 22\nPermitRootLogin no\nPasswordAuthentication no\n')])
no('task-ssh', [`echo 'PermitRootLogin no' >> ${cfg}`, `echo 'PasswordAuthentication no' >> ${cfg}`, 'systemctl reload sshd'])
assert.match(no('task-ssh', [E(cfg, 'PermitRootLogin nope\nPasswordAuthentication no\n'), 'sshd -t', 'systemctl restart sshd'])[1], /unsupported option/)

const su = '/etc/sudoers.d/webops'
play('task-sudo', [E(su, '%webops ALL=(root) /usr/bin/systemctl restart nginx\n'), 'visudo -c'])
play('task-sudo', ["echo '%webops ALL=(ALL:ALL) NOPASSWD: /usr/bin/systemctl restart nginx.service' > " + su])
no('task-sudo', [E(su, '%webops ALL=(ALL) ALL\n')])
no('task-sudo', [E(su, 'webops ALL=(root) /usr/bin/systemctl restart nginx\n')])
assert.match(no('task-sudo', [E(su, '%webops ALL=(root) systemctl restart nginx\n')])[0], /syntax error/)

play('task-git', ['git status', 'git switch -c fix-timeout', 'git add nginx.conf', 'git commit -m "Raise the proxy timeout"', 'git push -u origin fix-timeout', 'git log --oneline'])
play('task-git', ['git checkout -b fix-timeout', "git commit -am 'x y'", 'git push origin HEAD'])
play('task-git', ['git branch fix-timeout', 'git checkout fix-timeout', 'git add .', 'git commit -m x && git push --set-upstream origin fix-timeout'])
no('task-git', ['git add .', 'git commit -m x', 'git switch -c fix-timeout', 'git push -u origin fix-timeout'])
assert.match(no('task-git', ['git switch -c fix-timeout', 'git commit -am x', 'git push'])[2], /no upstream/)

play('task-script', ['./deploy.sh web01', 'chmod +x deploy.sh', './deploy.sh web01', "sed -i 's/bsah/bash/' deploy.sh", './deploy.sh web01', "sed -i 's/0]/0 ]/' deploy.sh", './deploy.sh web01', './deploy.sh'])
play('task-script', ['chmod 755 /root/deploy.sh', E('/root/deploy.sh', '#!/usr/bin/env bash\nif [[ $# -eq 0 ]]; then\n  echo "Usage: deploy.sh HOST"\n  exit 1\nfi\necho "Deploying to $1"\n')])
no('task-script', ['chmod +x deploy.sh', "sed -i 's/bsah/bash/' deploy.sh"])
assert.equal(no('task-script', ['chmod +x deploy.sh', './deploy.sh web01', "sed -i 's/0]/0 ]/' deploy.sh", 'bash deploy.sh web01'])[3], 'Deploying to web01')

play('task-port', ['systemctl status nginx', 'ss -tlnp', 'systemctl disable --now httpd', 'systemctl enable --now nginx', 'curl -I http://localhost'])
play('task-port', ['ss -tlnp | grep :80', 'systemctl stop httpd', 'systemctl disable httpd.service', 'systemctl start nginx', 'systemctl enable nginx'])
no('task-port', ['systemctl stop httpd', 'systemctl enable --now nginx'])
no('task-port', ['systemctl enable --now nginx'])

play('task-selinux', ['ls -Z /var/www/html', 'restorecon -Rv /var/www/html', 'curl -I http://localhost'])
play('task-selinux', ['setenforce 0', 'setenforce 1', 'restorecon /var/www/html/*'])
no('task-selinux', ['setenforce 0'])
no('task-selinux', ['chmod 777 /var/www/html/index.html'])

play('task-disk', ['df -h /var', 'du -sh /var', 'lsof +L1', 'systemctl restart collector', 'df -h'])
no('task-disk', ['systemctl stop collector'])
no('task-disk', ['rm /var/log/audit.log', 'systemctl restart collector'])

play('task-hosts', ['dig +short api.example.test', 'getent hosts api.example.test', "sed -i '/api.example.test/d' /etc/hosts", 'getent hosts api.example.test'])
play('task-hosts', [E('/etc/hosts', '127.0.0.1 localhost\n#192.0.2.12 api.example.test\n192.0.2.30 printer.example.test\n')])
no('task-hosts', ['rm /etc/hosts'])
no('task-hosts', ["sed -i 's/192.0.2.12/192.0.2.48/' /etc/hosts"])

play('task-proc', ['top', 'kill 4312', 'ps aux', 'kill -9 4312', 'renice -n 19 -p 4420'])
play('task-proc', ['pkill -KILL -f report.py', 'renice 19 4420'])
no('task-proc', ['kill 4312', 'renice 19 4420'])
no('task-proc', ['kill -9 4312', 'renice 10 4420'])

// Every task has all its parts, and its own solution's commands exist
for (const t of TASKS) {
  assert.ok(TOPICS[t.o] && t.q && t.x && t.sol && t.tip.length === 2 && t.goals.length > 2, t.id)
  const s = JSON.parse(JSON.stringify(t.init))
  for (const l of t.sol.replace(/ \\\n\s+/g, ' ').split('\n').filter(l => l[0] !== ' ' && !/^(nano|visudo -f|crontab -e)/.test(l))) assert.doesNotMatch(sh(t, s, l).out, /command not found|doesn't have that command|syntax error near/, t.id + ': ' + l)
}
// Typed commands: every listed answer is accepted, and no answer fits another question
assert.equal(new Set(TYPE.map(q => q.id)).size, TYPE.length)
for (const q of TYPE) {
  assert.ok(TOPICS[q.o] && q.q && q.x && q.a.length, q.id)
  for (const a of q.a) { assert.ok(accepts(q, a), q.id + ': ' + a); assert.ok(accepts(q, 'sudo  ' + a) || /[|;&]/.test(a), q.id + ': ' + a) }
  for (const other of TYPE) if (other !== q) assert.ok(!accepts(other, q.a[0]), q.id + ' also answers ' + other.id)
  for (const bad of ['', 'ls', q.a[0] + ' extra', q.a[0].split(' ')[0]]) if (!accepts(q, bad)) assert.match(nudge(q, bad, 3), /\.$|\?$/, q.id)
}
const any = (id, ...typed) => typed.forEach(x => assert.ok(accepts(TYPE.find(q => q.id === id), x), id + ' should accept ' + x))
const none = (id, ...typed) => typed.forEach(x => assert.ok(!accepts(TYPE.find(q => q.id === id), x), id + ' should refuse ' + x))
any('type-17', 'lvcreate -n lv_web -L10G vg_data', 'lvcreate --size 10G --name=lv_web vg_data', 'sudo /usr/sbin/lvcreate -L 10G vg_data -n lv_web')
none('type-17', 'lvcreate -l 10G -n lv_web vg_data', 'lvcreate -L 10G -n vg_data lv_web')
any('type-18', 'lvextend -L +5G -r /dev/vg_data/lv_web', 'lvextend --resizefs --size +5G /dev/vg_data/lv_web'); none('type-18', 'lvextend -r -L 5G /dev/vg_data/lv_web', 'lvextend -L +5G /dev/vg_data/lv_web')
any('type-21', 'mdadm -C /dev/md0 -l 1 -n 2 /dev/sdb /dev/sdc', 'mdadm -C /dev/md0 -l1 -n2 /dev/sdb /dev/sdc', 'mdadm --create /dev/md0 --raid-devices 2 --level 1 /dev/sdb /dev/sdc')
any('type-22', 'mdadm --manage /dev/md0 --fail /dev/sdc1', 'mdadm /dev/md0 -f /dev/sdc1')
any('type-25', 'ip a', 'ip address', 'ip addr show', 'ip address list', 'ip -brief a'); any('type-26', 'ip r', 'ip route list'); any('type-27', 'ip l set eth1 up'); any('type-28', 'ip a add 10.0.8.5/24 dev eth1'); none('type-28', 'ip a add 10.0.8.5 dev eth1')
any('type-30', 'ss -t -l -n -p', 'ss -pnlt', 'ss --tcp --listening --numeric --processes'); none('type-30', 'ss -tln', 'ss -tulnp')
any('type-33', 'make 1>build.log 2>&1', 'make &>build.log'); none('type-33', 'make 2>&1 > build.log', 'make > build.log', 'make >> build.log 2>&1')
any('type-36', 'tail -50f /var/log/app.log', 'tail -f -n50 /var/log/app.log', 'tail --follow --lines=50 /var/log/app.log')
any('type-38', 'sed -i "s/8080/9090/g" app.conf', 'sed --in-place \u2018s/8080/9090/g\u2019 app.conf'); none('type-38', "sed 's/8080/9090/g' app.conf", "sed -i 's/8080/9090/' app.conf")
any('type-37', "awk -F ':' '{print $1}' /etc/passwd"); none('type-37', 'awk -F: "{print $1}" /etc/passwd')
any('type-40', 'tar czf /backup/etc.tar.gz /etc', 'tar -c -z -f /backup/etc.tar.gz /etc', 'tar -cvzf /backup/etc.tar.gz /etc', 'tar --create --gzip --file=/backup/etc.tar.gz /etc'); none('type-40', 'tar -czf /etc /backup/etc.tar.gz', 'tar -xzf /backup/etc.tar.gz /etc')
any('type-41', 'tar -C /srv/restore -xvzf site.tar.gz'); any('type-43', 'rsync -av --delete /data/ /backup/data/'); none('type-43', 'rsync -a --delete /data /backup/data/')
any('type-54', 'chown --recursive ana:web /srv/www', 'chown -Rv ana:web /srv/www'); any('type-56', 'usermod -a -G docker ana', 'usermod --append --groups docker ana', 'usermod -G docker -a ana'); none('type-56', 'usermod -G docker ana')
any('type-62', 'kill -KILL 4312', 'kill -SIGKILL 4312', 'kill -s KILL 4312', 'kill -s 9 4312'); none('type-62', 'kill 4312')
any('type-70', 'systemctl enable nginx --now', 'systemctl --now enable nginx.service'); none('type-70', 'systemctl enable nginx', 'systemctl start nginx')
any('type-74', 'podman run --detach --publish 8080:80 nginx', 'podman run -dp 8080:80 nginx'); none('type-74', 'podman run -d -p 80:8080 nginx')
any('type-76', 'podman exec -ti web bash'); any('type-80', 'journalctl --unit=sshd --boot', 'journalctl -u sshd.service -b'); any('type-125', 'journalctl --boot=-1', 'journalctl -b-1')
any('type-81', 'firewall-cmd --add-service http --permanent'); any('type-107', "git commit -m 'Fix typo'", 'git commit --message "Fix typo"', 'git commit -m \u201cFix typo\u201d'); none('type-107', 'git commit -m Fix typo')
any('type-122', 'du -h -x --max-depth 1 /var', 'du -hxd1 /var'); any('type-90', 'faillock --reset --user=ana'); any('type-100', 'ansible-playbook site.yml --check', 'ansible-playbook -C site.yml')
any('type-102', 'chmod +x ./deploy.sh'); any('type-64', 'nohup ./backup.sh&'); none('type-64', 'nohup ./backup.sh')
any('type-59', 'passwd --lock ben', 'usermod --lock ben'); none('type-59', 'chage -e 0 ben', 'chage -E 1 ben', 'usermod -l ben', 'passwd -e ben')
any('type-112', 'iptables -A INPUT -j ACCEPT -m conntrack --ctstate ESTABLISHED,RELATED', 'sudo iptables --append INPUT -m conntrack --ctstate RELATED,ESTABLISHED --jump ACCEPT'); none('type-112', 'iptables -A OUTPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT', 'iptables -A INPUT --ctstate ESTABLISHED,RELATED -j ACCEPT', 'iptables -A INPUT -m conntrack --ctstate NEW -j ACCEPT')
any('type-113', 'iptables -A INPUT --protocol tcp --dport 22 -j ACCEPT', 'iptables -A INPUT -p tcp --dport=22 -j ACCEPT'); none('type-113', 'iptables -A FORWARD -p tcp --dport 22 -j ACCEPT', 'iptables -A INPUT -p tcp --dport 22 -j DROP', 'iptables -A INPUT --dport 22 -j ACCEPT')
any('type-110', 'usermod --expiredate 1 ben', 'usermod -e 1 -L ben'); none('type-110', 'chage -e 1 ben', 'passwd -l ben', 'usermod -L ben', 'chage -E -1 ben')
any('type-111', 'passwd --expire ben', 'chage --lastday 0 ben'); none('type-111', 'chage -E 0 ben', 'usermod -e 1 ben')
assert.match(nudge(TYPE.find(q => q.id === 'type-110'), 'chage -e 1 ben', 1), /upper and lower case/)
assert.match(nudge(TYPE.find(q => q.id === 'type-56'), 'usermod -G docker ana', 1), /option is missing/)
assert.match(nudge(TYPE.find(q => q.id === 'type-56'), 'useradd ana', 2), /starts with `usermod`/)
assert.match(nudge(TYPE.find(q => q.id === 'type-33'), 'make > "build.log', 1), /quote/)
// Every box says what it shows, or starts with a prompt
const Q = require('node:vm').runInNewContext(part('const Q =', 'const GUIDES =') + ';Q', {}, { timeout: 5000 })
for (const q of Q) if (q.e) assert.ok(q.l || /^\S*[$#] ./.test(q.e), q.id + ' needs a label for its box')
console.log('All task and command checks passed.')
