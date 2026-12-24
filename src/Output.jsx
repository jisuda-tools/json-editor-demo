import React, { useEffect, useState } from 'react'
import { Braces, Check, Copy } from 'lucide-react'
import { exampleCode } from './examples'

// JSON 字符串作为 React 文本渲染，保留引号、换行及用户输入的标签。
function JsonLine({ line }) {
  const parts = line.split(/("(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|true|false|null)/gi)
  return parts.map((part, index) => {
    if (index % 2 === 0) return part
    const kind = part.startsWith('"')
      ? (parts[index + 1].startsWith(':') ? 'property' : 'string')
      : (Number.isFinite(Number(part)) ? 'number' : 'literal')
    return <span className={kind} key={index}>{part}</span>
  })
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // 部分浏览器打开本地 HTML 时不提供 Clipboard API。
    const target = document.createElement('textarea')
    target.value = text
    target.style.cssText = 'position:fixed;top:0;left:-10000px'
    document.body.append(target)
    target.select()
    try {
      if (!document.execCommand('copy')) throw new Error('复制失败')
    } finally {
      target.remove()
    }
  }
}

export default function Output({ values, schema }) {
  const [tab, setTab] = useState('JSON 数据')
  const [status, setStatus] = useState('')
  const tabs = schema ? ['JSON 数据', 'Schema', 'React 代码'] : ['JSON 数据', 'React 代码']
  const react = tab === 'React 代码'
  const text = react ? exampleCode(schema, values) : JSON.stringify(tab === 'Schema' ? schema : values, null, 2)

  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 1800)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await copyText(text)
      setStatus('已复制')
    } catch {
      setStatus('请手动复制')
    }
  }

  return (
    <section className="panel output" aria-label="数据和代码">
      <div className="panel-head">
        <div className="tabs" role="group" aria-label="查看输出">
          {tabs.map(label => (
            <button key={label} aria-pressed={tab === label} onClick={() => { setTab(label); setStatus('') }}>
              {label === 'JSON 数据' && <Braces size={18} />}{label}
            </button>
          ))}
        </div>
        <button className="text-button" onClick={copy} aria-live="polite">
          {status === '已复制' ? <Check /> : <Copy />}{status || '复制'}
        </button>
      </div>
      <pre tabIndex={0} key={tab} aria-label={tab}>
        <code>{text.split('\n').map((line, i) => (
          <span className="line" key={i}>{react ? line : <JsonLine line={line} />}{'\n'}</span>
        ))}</code>
      </pre>
    </section>
  )
}
