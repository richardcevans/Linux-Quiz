# Linux Quiz

Browser-based learning tools for ITSC 1301 and ITSC 2325 students. Five HTML files, no installation required.

| File | What it is |
|---|---|
| `linux-quiz.html` | Multiple-choice quiz — 248 questions across 7 categories |
| `linux-plus.html` | CompTIA Linux+ (XK0-006) practice: 1393 questions with explanations, 111 commands to type, 16 hands-on tasks, study guides and 13 virtual machine labs, made for phones |
| `linux-plus-flashcards.html` | Offline Linux+ recall practice covering all 29 objectives, with spaced reviews and saved cards |
| `linux-plus-labs.html` | Five interactive troubleshooting incidents with a simulated terminal and automatic checks |
| `terminal-invaders.html` | Arcade game — type Linux commands to destroy invaders |

## Getting started

1. Click the green **Code** button on this page, then click **Download ZIP**
2. Unzip the downloaded file
3. Open any of the HTML files in any web browser (Chrome, Firefox, Edge)

That's it — no installation required.

## How to use

Answer 10 questions per set, then review your results and start the next set. Use the category buttons to focus on a specific topic. Use the **Light / Navy / Dark** buttons in the top right to switch themes.

## Question bank

~248 questions across 7 categories:

| Category | Questions | Topics |
|---|---|---|
| Files & Filesystem | 116 | BASH shell, vi/vim, grep/sed/awk, piping & redirection, echo/cat/touch/mkdir, mount/umount, ext4, fdisk, /etc/ /var/ /dev/ /home/ /proc/, man pages, shell variables ($PATH, $USER, $0, $1), case sensitivity, history, env, alias, tee, diff, lsblk, rsync, gzip, unzip |
| Processes & Services | 44 | systemctl, journalctl, ps, PIDs, kill, run levels, systemd targets, GUIs, desktop environments, rsyslog, cron, uptime, date, uname |
| Security & Hardening | 30 | PAM, firewalls, VPNs, encryption, SSH hardening, fail2ban, least privilege, iptables, ACLs, hashing, digital signatures |
| Networking & Firewall | 21 | SSH, sshd, scp, UFW, ping, netstat, ip addr, ports, ssh-copy-id, /etc/services, shutdown |
| Users & Permissions | 14 | useradd, adduser, usermod, userdel, passwd, whoami, id, groups, sudo, su, /etc/passwd, /etc/shadow, /etc/sudoers |
| File Permissions | 13 | chmod, chown, chgrp, reading permission strings (rwxr-x---), numeric permissions (755, 644) |
| Package Management | 10 | apt, dpkg |

## Features

- Randomized question order each set
- Category filter to drill a specific topic
- Avoid-recent window (10/20/30/Off) to prevent seeing the same question too soon
- Wrong answers re-queued for retry in the same session
- Go back to any question in the current set to review or re-answer it
- End-of-set review showing correct answers for missed questions
- Set history table tracking score and accuracy across rounds
- Light, Navy, and Dark themes
- Phone layout on narrow screens

---

## Focused drills

Choose **Focused drills** on the Linux+ home page for Bash redirection (24 questions), `find` (18) and `/proc` (18). Each topic has Basics, Intermediate and Challenge sets. Predict the result before choosing an answer. At the end, retry missed questions, repeat the level or advance. The same topics are available in the flashcard filter.

## Administration study guides

Each guide includes a comparison table, an ordering exercise, practice questions and a link to its flashcards. For a shorter session, expand a topic in **Focused drills** and pick a level.

| Study guide | New questions by drill |
|---|---|
| Graphical Linux | Graphical Linux (12) |
| Centralized authentication | Centralized authentication (15) |
| Logging and monitoring | Syslog and rsyslog (10), monitoring and webhooks (8), file integrity and compliance (10) |
| Infrastructure automation | OpenTofu (8), Puppet (8), Python for administrators (12) |

The automation guide also reviews four existing Ansible and Kubernetes questions.

## Firewall drills

Objective 3.2 has 54 dedicated practice questions across UFW (12), iptables (12), firewalld (10), nftables (10) and NAT and Netfilter (10). Use the three levels on the quiz home page or the topic filters in flashcards.

The Ubuntu and Fedora exercises in [Unixerius Lesson 14](https://github.com/unixerius/XK0-006/tree/main/Lesson%20014%20-%20PAM%20Firewalls%20Security%20best%20practices) inspired original scenarios about service reachability, firewall profiles, SSH and NTP. Check the [Ubuntu firewall guide](https://ubuntu.com/server/docs/firewalls/), [firewall-cmd manual](https://firewalld.org/documentation/man-pages/firewall-cmd.html), [iptables manual](https://man7.org/linux/man-pages/man8/iptables.8.html) and [nftables manual](https://netfilter.org/projects/nftables/manpage.html) for command details.

## Linux+ troubleshooting simulator

Open `linux-plus-labs.html` or follow the troubleshooting link under Hands-on labs in the Linux+ quiz. Restore a web service, fix directory permissions, reclaim disk space, diagnose stale name resolution and correct a backup timer.

Type `help` or tap the command list to see the supported commands. Choose a command, press Run and observe how the host changes. **Check fix** evaluates each goal against the simulated state. Use the two hints if you get stuck. Restart resets just the selected incident.

The exercises are original and inspired by [SadServers](https://sadservers.com/scenarios). They run offline, use simplified command output and never invoke a real shell. The simulator only accepts its listed commands and selected aliases. Progress stays in this browser separately from the quiz and VM labs. For real Linux practice, try the hosted scenarios or the VM labs.

## Linux+ flashcards

Open `linux-plus-flashcards.html` or choose **Study flashcards** on the Linux+ quiz home screen. Keep both pages in the same folder for two-way navigation. Each page also works by itself.

Choose a domain or objective, recall the answer, then press Space to reveal it. Rate yourself with 1–4 for Again, Hard, Good or Easy. Press S to save a card. The first reviews are scheduled after 10 minutes, 1 day, 3 days or 7 days respectively. Reviews are saved in this browser separately from quiz results. Moving the file or switching browsers may make saved progress unavailable.

The cards use single-answer prompts and explanations from the quiz. After editing the question bank, run `node build-flashcards.cjs` to refresh the embedded deck. Existing question IDs preserve review schedules. Node is only needed for rebuilding.

## Linux+ practice

`linux-plus.html` covers the five domains of CompTIA Linux+ XK0-006. The questions are original, not real exam questions, and this project isn't affiliated with CompTIA.

- **Practice 10 questions:** shows new questions first, favors weak topics, and adds up to two you missed at least 12 hours before. Questions you know return once nothing new is left
- **Read the output, find the cause:** real-looking command output to diagnose. After you answer, the part that gives it away is highlighted
- **What would you do?:** workplace situations where you choose the best next step
- **Study guides:** the four administration guides above, directories and devices, mounting and NFS, the kernel with initramfs and GRUB, the `ip` command, firewall chains, connection tracking, redirection and pipes, RAID with mdadm, LVM, boot and recovery, and packages. Each has a short read, drills that put the steps in order, questions from easy to hard, flashcards and sometimes a lab
- **Memory tricks:** in the explanations where one helps
- **Exam-style scenarios:** longer questions, some with command output to read or two answers to choose
- **Practice one domain or objective:** every question names its exam objective, and you can see how many you know in each
- **Type the command:** read the job and type the command from memory. Options work in any order, and common variants count as right
- **Hands-on tasks:** change a simulated server in a terminal until every goal is met, with hints and a solution. Nothing runs on your device
- **Hands-on labs:** tasks for a throwaway virtual machine, with check commands and a solution. Labs marked "Untested" haven't been run on a real system yet
- **Timed practice exam:** 30 or 90 questions, one minute each, in the same domain mix as the real exam. It starts with hands-on tasks, 2 of the 30 or 4 of the 90
- **Notes for Solaris admins:** appear where a Linux command differs from what Solaris taught you

Progress is saved in your browser.

### Questions per objective

Numbers follow CompTIA's published XK0-006 outline. Topic names are shortened.

| Objective | Topic | Questions |
|---|---|---|
| 1.1 | Linux basics and boot | 64 |
| 1.2 | Devices and kernel modules | 43 |
| 1.3 | Storage | 115 |
| 1.4 | Network configuration | 42 |
| 1.5 | Shell operations | 67 |
| 1.6 | Backup and restore | 21 |
| 1.7 | Virtualization | 19 |
| 2.1 | Files and directories | 42 |
| 2.2 | Local accounts | 36 |
| 2.3 | Processes and jobs | 38 |
| 2.4 | Software | 43 |
| 2.5 | systemd | 35 |
| 2.6 | Containers | 27 |
| 3.1 | Authentication and logging | 50 |
| 3.2 | Firewalls | 116 |
| 3.3 | OS hardening | 49 |
| 3.4 | Account hardening | 29 |
| 3.5 | Cryptography | 25 |
| 3.6 | Compliance and audit | 39 |
| 4.1 | Automation tools | 62 |
| 4.2 | Shell scripts | 34 |
| 4.3 | Python basics | 42 |
| 4.4 | Git | 33 |
| 4.5 | Responsible AI use | 24 |
| 5.1 | Monitoring | 48 |
| 5.2 | Hardware, storage and OS problems | 88 |
| 5.3 | Network problems | 58 |
| 5.4 | Security problems | 48 |
| 5.5 | Performance problems | 56 |

### Thanks

The [Kilala comparison](https://www.kilala.nl/index.php?id=2609) suggested topics for the administration guides. Use the [published XK0-006 objectives](https://lecbyo.files.cmp.optimizely.com/download/4ae79a48529711f08baa4a1390fb0d85) for exam scope. References include the [OpenTofu plan guide](https://opentofu.org/docs/cli/commands/plan/), [Puppet glossary](https://help.puppet.com/core/current/content/puppetcore/glossary.htm), [rsyslog filters](https://www.rsyslog.com/doc/configuration/filters.html) and [Wayland FAQ](https://wayland.freedesktop.org/faq.html).

These resources helped identify topics for practice. The questions are written from scratch, and no text was copied.

- The [Linux+ XK0-006 study deck](https://quizlet.com/1106694061/linux-xk0-006-flash-cards/) suggested topics for ten original scenarios. Check the [Linux filesystem hierarchy](https://man7.org/linux/man-pages/man7/hier.7.html) for the distinction between / and /root, and [sysctl.d](https://man7.org/linux/man-pages/man5/sysctl.d.5.html) for boot-time settings.
- Roderick W. Smith’s *CompTIA Linux+ Complete Study Guide* (LX0-101/LX0-102), chapter 4, inspired six exercises on file operations and permissions. The older edition is used only for Linux fundamentals.
- [DailyDebian’s XK0-006 practice page](https://dailydebian.com/blogs/practice-questions/comptia-linux-plus-xk0-006-practice-questions) inspired six exercises on modules, containers, Bash, logging and AI review.
- [Linux Guide, 14th edition, by Daniele Raffo](https://dr0.ch/linux-guide.pdf) inspired 12 original scenarios covering storage, shell tools, administration, security and troubleshooting.
- [CompTIA Linux+ notes by ismet55555](https://github.com/ismet55555/CompTIA_Linux_Plus_Notes) (public domain)
- [Linux+ course files by Tess Sluijter-Stek, Unixerius](https://github.com/unixerius/XK0-006) (CC BY-NC-SA 4.0), with labs, slides and links to free quizzes

To add a question, copy an entry in the `Q` list. Give it a new `id` and put the right answer first in `c`; the page shuffles the choices. For command output, use `e`, say what it is in `l` (such as "Output of `ss -ltn`", or nothing if it starts with a prompt), and list the exact text that gives the answer in `k` to highlight it. For "what would you do" situations, set `w:1`. For "choose two", set `n:2` and put both right answers first.

The commands to type are in `TYPE`, with every accepted answer in `a`. The hands-on tasks are in `TASKS`. Each has a starting state, the commands its terminal knows, goals and a solution. After a change, run `node test-tasks.cjs`, which solves every task and also tries wrong ways.

---

## Terminal Invaders

An arcade game in the style of Space Invaders. Rows of enemies descend toward your terminal — each one shows a hint describing a Linux command. Type the correct command and press Enter to fire. Miss too many, and it's game over.

### How to play

1. Open `terminal-invaders.html` in a browser
2. Choose a difficulty: **Easy**, **Medium**, or **Hard**
3. Read the hint on each enemy (e.g. *list files*) and type the matching Linux command (`ls`) in the prompt at the bottom
4. Press **Enter** to fire — a correct command destroys the matching enemy and scores points
5. Wrong command? You get an error message and nothing fires — try again
6. Clear all 6 enemies to advance to the next wave. There are 5 waves per game.

### Scoring

Points per kill depend on both the command's tier and your chosen difficulty (higher difficulty = higher points):

| Tier | Color | Commands | Easy | Medium | Hard |
|---|---|---|---|---|---|
| Basic | Green | ls, pwd, cd, clear, date, echo | 10 | 15 | 20 |
| Files | Cyan | cat, cp, mv, rm, mkdir, touch, head, tail, less | 20 | 30 | 40 |
| System | Orange | ps, top, free, df, who, whoami, kill, grep, man | 30 | 45 | 60 |
| Advanced | Red | chmod, chown, ssh, wget, find, diff | 40 | 60 | 80 |

### Lives and enemies

You start with **3 lives**. You lose a life when:
- An enemy wave descends past the ground line
- A bomb dropped by an enemy hits your terminal

### Hint system

Press **Ctrl+H** during a wave to reveal the answer for the leftmost un-hinted enemy. A confirmation prompt appears — press **Y** or **Enter** to confirm, **N** or **Esc** to cancel. Each hint costs 1 life.

### High scores

After each game, if your score ranks in the top 10, you are prompted to enter 3 initials. Scores persist in your browser (localStorage) and appear on the title screen.

### Difficulty comparison

| | Easy | Medium | Hard |
|---|---|---|---|
| Formation speed | Slow | Moderate | Fast |
| Bomb frequency | Rare | Occasional | Frequent |
| Speed on kills | +40% | +60% | +80% |

### Command reference (all 30 commands)

`ls` `pwd` `cd` `clear` `date` `echo` `cat` `cp` `mv` `rm` `mkdir` `touch` `head` `tail` `less` `ps` `top` `free` `df` `who` `whoami` `kill` `grep` `man` `chmod` `chown` `ssh` `wget` `find` `diff`

Each game shuffles all 30 commands and deals 6 per wave — no command repeats within a game.

---

## Linux Quiz

Covers beginner-level Linux topics including the BASH shell, vi, file management, piping and redirection, user administration, package management, networking, SSH, services, logging, run levels, GUIs, and Linux security fundamentals.
