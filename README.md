# JSON Editor 指标卡配置演示

基于 [@wibetter/json-editor 8.1.1](https://www.npmjs.com/package/@wibetter/json-editor) 和 React 18。解压后用浏览器打开 [dist/index.html](dist/index.html) 即可离线操作，也可以单独复制这个 HTML 文件。页面顶部的文档和 npm 链接需要联网。

![表单、指标卡预览和 JSON 输出](preview.png)

## 一分钟演示

1. 在「成交额」中将金额改成 `0`，按 Tab。卡片显示 **0 元**，JSON 的 `amount` 也是数字 `0`。
2. 把单位改成「万元」，按回车。关闭「显示单位」，单位输入框和卡片上的单位一起消失，JSON 仍保留 `"unit": "万元"`。重新开启后可看到原值。
3. 点「编辑源码」，将 `amount` 改成 `8600`，稍等或移开焦点。点「返回表单」，金额框也变成 `8600`。如果 JSON 语法或字段有误，预览和导出沿用上一次有效数据。
4. 切到「订单量」，把 `128` 改成 `256`。这个示例只传数据，编辑器自动推断控件。切回「成交额」时，刚才的修改仍在。
5. 用预览区的色点换主题，点右上角的月亮切换暗黑模式。选择「JSON 数据」「Schema」或「React 代码」，点「复制」可获取当前内容。自动推断示例没有手写 Schema。

「重置」仅恢复当前卡片。「导出 JSON」只包含当前卡片的数据，主题和插图属于演示页。修改保存在当前页面内，刷新后恢复初始值。表单清空数字时按 `0` 处理，避免自动推断将 `null` 切换成其他控件。

## 开发与构建

使用 Node.js 20.19+（20.x）或 22.12 及以上版本，在本目录执行以下命令，然后访问终端输出的本地地址。

```sh
npm ci
npm run dev
```

运行 `npm run build` 重新生成单文件 `dist/index.html`。只想将示例接入现有 React 18 项目时，运行 `npm install @wibetter/json-editor@8.1.1`，把页面「React 代码」里的最小示例复制到项目的 `App.jsx`。

## 源码入口

- [src/App.jsx](src/App.jsx) 用 `editorKey` 切换卡片，用 `onChange` 更新预览和输出。源码模式开启 `jsonView`，并将 `jsonViewReadOnly` 设为 `false`。
- [src/examples.js](src/examples.js) 定义初始数据、金额范围、`onShow` 联动规则、源码校验和 React 示例。
- [src/Output.jsx](src/Output.jsx) 展示和复制当前 JSON、Schema 与 React 代码。
