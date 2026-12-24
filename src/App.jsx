import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import { version } from '@wibetter/json-editor/package.json'
import {
  ArrowUpRight, BookOpen, Braces, ChartNoAxesCombined, CodeXml, Download, Eye,
  Lightbulb, ListFilter, Moon, RotateCcw, ShoppingBag, SlidersHorizontal, Sun, Wallet,
} from 'lucide-react'
import { initialValues, salesSchema, validateData } from './examples'
import Output from './Output.jsx'
import Bars from './Bars.jsx'

const themes = [
  { name: '紫色', color: '#6355e8', light: '#9890ff' },
  { name: '蓝色', color: '#2567d8', light: '#6cbaff' },
  { name: '青色', color: '#008374', light: '#4ed6b2' },
  { name: '橙色', color: '#ce541d', light: '#ffad61' },
]

function Header({ dark, onThemeChange }) {
  const label = dark ? '切换到浅色模式' : '切换到暗黑模式'
  return (
    <header className="topbar">
      <div className="container bar-content">
        <div className="brand">
          <span className="brand-mark"><Braces size={23} strokeWidth={2.4} /></span>
          JSON Editor <span className="version">v{version}</span>
        </div>
        <nav aria-label="相关链接和外观">
          <a href="https://json-editor-docs.netlify.app/guide/json-editor.html" target="_blank" rel="noreferrer">
            <BookOpen size={17} />使用文档
          </a>
          <a href="https://www.npmjs.com/package/@wibetter/json-editor" target="_blank" rel="noreferrer">
            npm <ArrowUpRight size={15} />
          </a>
          <span className="divider" />
          <button className="icon-button" aria-label={label} title={label} onClick={onThemeChange}>
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </nav>
      </div>
    </header>
  )
}

function Preview({ values, sales, theme, setTheme }) {
  const Icon = sales ? Wallet : ShoppingBag
  const number = sales ? values.amount : values.count
  const formatted = number.toLocaleString('zh-CN', { maximumFractionDigits: 20 })
  const unit = sales ? values.showUnit && values.unit : '单'
  return (
    <section className="panel preview">
      <div className="panel-head">
        <h2><Eye />实时预览</h2>
        <div className="swatches" role="group" aria-label="主题色">
          {themes.map(item => (
            <button
              key={item.color}
              style={{ '--swatch': item.color }}
              aria-label={item.name + '主题'}
              title={item.name + '主题'}
              aria-pressed={theme === item}
              onClick={() => setTheme(item)}
            />
          ))}
        </div>
      </div>
      <div className="canvas">
        <article className="metric" aria-live="polite">
          <Bars />
          <div className="metric-title"><span><Icon size={19} /></span>{values.title}</div>
          <div className={formatted.length > 7 ? 'metric-value compact' : 'metric-value'}>
            <strong>{formatted}</strong>
            {unit && <span>{unit}</span>}
          </div>
        </article>
      </div>
    </section>
  )
}

function download(id, values) {
  const blob = new Blob([JSON.stringify(values, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = id + '.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function App() {
  const [id, setId] = useState('sales')
  const [cards, setCards] = useState(initialValues)
  const [source, setSource] = useState(false)
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(themes[0])
  const [dark, setDark] = useState(false)
  const sales = id === 'sales'
  const values = cards[id]
  // 订单量示例不传 Schema，由包根据 title 和 count 推断控件。
  const schema = sales ? salesSchema : undefined

  function update(next) {
    const message = source ? validateData(id, next) : ''
    setError(message)
    if (message) return
    // 数字框清空时返回 null。按零处理，避免自动推断把数字框替换为 JSON 控件。
    const key = sales ? 'amount' : 'count'
    const data = next[key] === null ? { ...next, [key]: 0 } : next
    setCards(current => ({ ...current, [id]: data }))
  }

  function showForm(nextId) {
    setError('')
    setSource(false)
    setId(nextId)
  }

  function reset() {
    showForm(id)
    setCards(current => ({ ...current, [id]: initialValues[id] }))
  }

  return (
    <div className={dark ? 'app dark' : 'app'} style={{ '--brand': theme.color, '--light': theme.light }}>
      <Header dark={dark} onThemeChange={() => setDark(!dark)} />
      <main className="container">
        <div className="intro">
          <div>
            <h1>指标卡配置演示</h1>
            <p>编辑表单或 JSON 源码，实时预览指标卡。</p>
          </div>
          <div className="actions">
            <button className="btn" onClick={reset}><RotateCcw />重置</button>
            <button className="btn primary" onClick={() => download(id, values)}><Download />导出 JSON</button>
          </div>
        </div>
        <div className="workspace">
          <section className="panel settings">
            <div className="panel-head">
              <h2><SlidersHorizontal />配置面板</h2>
              <button className="text-button" onClick={() => source ? showForm(id) : setSource(true)}>
                {source ? <><ListFilter />返回表单</> : <><CodeXml />编辑源码</>}
              </button>
            </div>
            <div className="settings-body">
              <div className="examples" role="group" aria-label="选择示例">
                <button aria-pressed={sales} onClick={() => !sales && showForm('sales')}>
                  <ChartNoAxesCombined />成交额
                </button>
                <button aria-pressed={!sales} onClick={() => sales && showForm('orders')}>
                  <ShoppingBag />订单量
                </button>
              </div>
              <div className="editor">
                <JSONEditor
                  key={source ? 'source' : 'form'}
                  editorKey={id}
                  schemaData={schema}
                  jsonData={values}
                  options={{
                    cache: false, theme: theme.color, darkMode: dark,
                    jsonView: source, jsonViewReadOnly: false,
                  }}
                  onChange={update}
                />
                {error && <p role="alert" className="error">{error}</p>}
              </div>
              <aside className="hint">
                <Lightbulb size={18} />
                <div>
                  <h3>{source ? '直接编辑 JSON' : sales ? '试试字段联动' : '自动推断控件'}</h3>
                  <p>{source
                    ? '保留原有字段并修改值。预览和导出使用最近一次有效的 JSON。'
                    : sales
                      ? '关闭「显示单位」，输入框和卡片会隐藏单位，JSON 中仍保留原值。'
                      : '只传入 JSON，编辑器会自动生成文本框和数字输入框。试着把订单量改成 256。'}</p>
                </div>
              </aside>
            </div>
          </section>
          <Preview values={values} sales={sales} theme={theme} setTheme={setTheme} />
          <Output key={id} values={values} schema={schema} />
        </div>
      </main>
    </div>
  )
}
