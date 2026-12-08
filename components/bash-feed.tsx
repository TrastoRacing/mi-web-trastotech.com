'use client'

import { useEffect, useState } from 'react'

type Line = { id: number; kind: 'cmd' | 'out' | 'ok'; text: string }

const SCRIPTS: { cmd: string; out: string[] }[] = [
  { cmd: 'uptime', out: [' 09:42:17 up 187 days,  3:12,  1 user,  load average: 0.21, 0.18, 0.15'] },
  {
    cmd: 'docker ps --format "{{.Names}}\\t{{.Status}}"',
    out: ['nextcloud      Up 12 days', 'jellyfin       Up 12 days', 'vaultwarden    Up 12 days', 'grafana        Up 9 days'],
  },
  { cmd: 'df -h / | tail -1', out: ['/dev/nvme0n1p2  932G  418G  467G  48% /'] },
  {
    cmd: 'ansible all -m ping -o',
    out: ['srv-01 | SUCCESS => {"ping": "pong"}', 'srv-02 | SUCCESS => {"ping": "pong"}', 'nas-01 | SUCCESS => {"ping": "pong"}'],
  },
  {
    cmd: 'kubectl get pods -n prod',
    out: ['NAME                     READY   STATUS    RESTARTS', 'api-7d9f8c6b5-x2kqp      1/1     Running   0', 'worker-5c8b7d9f4-m8tzn   1/1     Running   0'],
  },
  { cmd: 'systemctl is-active nginx sshd docker', out: ['active', 'active', 'active'] },
  { cmd: 'free -h | grep Mem', out: ['Mem:   31Gi   9.8Gi   4.1Gi   412Mi   17Gi   20Gi'] },
  { cmd: "grep -c ERROR /var/log/batch/*.log | awk -F: '{s+=$2} END {print s}'", out: ['0'] },
  { cmd: 'ping -c 1 trastotech.com | tail -1', out: ['rtt min/avg/max/mdev = 8.214/8.214/8.214/0.000 ms'] },
  {
    cmd: 'git pull && docker compose up -d',
    out: ['Already up to date.', '[+] Running 6/6', ' ✔ Container stack-db-1     Running', ' ✔ Container stack-app-1    Started'],
  },
  { cmd: 'tail -n 2 /var/log/syslog', out: ['CRON[2214]: (root) CMD (/opt/scripts/backup.sh)', 'backup.sh: snapshot completado en 42s'] },
  { cmd: 'openssl x509 -enddate -noout -in cert.pem', out: ['notAfter=Mar  4 23:59:59 2027 GMT'] },
]

const MAX_LINES = 22
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export function BashFeed() {
  const [lines, setLines] = useState<Line[]>([])
  const [typing, setTyping] = useState('')

  useEffect(() => {
    let cancelled = false
    let nextId = 0
    let lastIndex = -1
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const push = (kind: Line['kind'], text: string) =>
      setLines((prev) => [...prev, { id: nextId++, kind, text }].slice(-MAX_LINES))

    const pickScript = () => {
      let index = Math.floor(Math.random() * SCRIPTS.length)
      if (index === lastIndex) index = (index + 1) % SCRIPTS.length
      lastIndex = index
      return SCRIPTS[index]
    }

    if (reduceMotion) {
      SCRIPTS.slice(0, 4).forEach((script) => {
        push('cmd', script.cmd)
        script.out.forEach((text) => push('out', text))
      })
      return
    }

    const run = async () => {
      while (!cancelled) {
        const script = pickScript()
        for (let i = 1; i <= script.cmd.length; i++) {
          if (cancelled) return
          setTyping(script.cmd.slice(0, i))
          await sleep(25 + Math.random() * 55)
        }
        await sleep(250)
        if (cancelled) return
        setTyping('')
        push('cmd', script.cmd)
        for (const text of script.out) {
          await sleep(70 + Math.random() * 120)
          if (cancelled) return
          push('out', text)
        }
        await sleep(900 + Math.random() * 900)
      }
    }
    run()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="flex h-96 w-full flex-col justify-end overflow-hidden font-mono text-xs leading-relaxed [font-variant-ligatures:none] lg:h-[30rem] lg:text-[13px]"
    >
      {lines.map((line) =>
        line.kind === 'cmd' ? (
          <p key={line.id} className="truncate text-foreground">
            <span className="text-primary">trasto@homelab</span>
            <span className="text-muted-foreground">:~$</span> {line.text}
          </p>
        ) : (
          <p key={line.id} className="truncate whitespace-pre text-muted-foreground">
            {line.text}
          </p>
        ),
      )}
      <p className="truncate text-foreground">
        <span className="text-primary">trasto@homelab</span>
        <span className="text-muted-foreground">:~$</span> {typing}
        <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 bg-primary animate-blink" />
      </p>
    </div>
  )
}
