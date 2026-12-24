// 成交额使用 npm 示例的字段及联动规则。关闭对象外框，复用页面上的面板标题。
export const salesSchema = {
  type: 'object',
  title: '指标卡',
  wrapWithPanel: false,
  propertyOrder: ['title', 'amount', 'showUnit', 'unit'],
  properties: {
    title: { type: 'input', title: '指标标题' },
    amount: { type: 'number', title: '金额', minimum: 0, maximum: 1000000 },
    showUnit: { type: 'boolean', title: '显示单位' },
    unit: { type: 'input', title: '单位', onShow: 'showUnit' },
  },
}

export const initialValues = {
  sales: { title: '本月成交额', amount: 12800, showUnit: true, unit: '元' },
  orders: { title: '今日订单', count: 128 },
}

// 源码编辑器负责 JSON 语法校验。这里再检查卡片所需的字段，错误时保留上次有效预览。
export function validateData(id, data) {
  const fields = Object.keys(initialValues[id])
  if (!data || Object.keys(data).length !== fields.length || fields.some(k => !Object.hasOwn(data, k))) {
    return '请保留以下字段：' + fields.join('、')
  }
  if (typeof data.title !== 'string') return 'title 必须是字符串。'
  if (id === 'sales') {
    if (typeof data.showUnit !== 'boolean') return 'showUnit 只能是 true 或 false。'
    if (typeof data.unit !== 'string') return 'unit 必须是字符串。'
    const { minimum, maximum } = salesSchema.properties.amount
    if (!Number.isFinite(data.amount) || data.amount < minimum || data.amount > maximum) {
      return 'amount 必须是 0 到 1,000,000 之间的数字。'
    }
  } else if (!Number.isFinite(data.count) || data.count < 0 || data.count > 1000) {
    return 'count 必须是 0 到 1,000 之间的数字。'
  }
  return ''
}

// 接入代码使用当前值，复制后可作为 React 项目的 App.jsx 独立运行。
export function exampleCode(schema, values) {
  const definition = schema ? 'const schema = ' + JSON.stringify(schema, null, 2) + '\n\n' : ''
  const amount = schema ? '{values.amount} {values.showUnit && values.unit}' : '{values.count} 单'
  return `import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'

${definition}export default function App() {
  const [values, setValues] = useState(${JSON.stringify(values, null, 2).replaceAll('\n', '\n  ')})

  return (
    <main>
      <JSONEditor${schema ? '\n        schemaData={schema}' : ''}
        jsonData={values}
        options={{ cache: false }}
        onChange={setValues}
      />
      <h2>{values.title} · ${amount}</h2>
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}`
}
