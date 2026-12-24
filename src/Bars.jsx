import React from 'react'

// 指标卡的装饰插图。各柱的三个面共享同一组渐变，随主题底色变化。
export default function Bars() {
  return (
    <svg className="bars" viewBox="0 0 260 180" aria-hidden="true">
      <defs>
        <linearGradient id="front" x2="0" y2="1">
          <stop stopColor="white" stopOpacity=".84" />
          <stop offset="1" stopColor="white" stopOpacity=".08" />
        </linearGradient>
        <linearGradient id="side" x2="0" y2="1">
          <stop stopColor="white" stopOpacity=".38" />
          <stop offset="1" stopColor="white" stopOpacity=".03" />
        </linearGradient>
        <linearGradient id="top" x2="1" y2=".7">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity=".58" />
        </linearGradient>
        <linearGradient id="rise">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".26" stopColor="white" stopOpacity=".7" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <pattern id="grid" width="56" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 0 56 28M56 0 0 28" stroke="white" strokeOpacity=".28" strokeWidth=".7" />
        </pattern>
        <radialGradient id="fade">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="floor"><ellipse cx="148" cy="143" rx="133" ry="68" fill="url(#fade)" /></mask>
        <path id="spark" d="M0-7Q.5-.5 6 0Q.5.5 0 7Q-.5.5-6 0Q-.5-.5 0-7" fill="white" />
      </defs>
      <path d="M0 0H260V180H0Z" fill="url(#grid)" mask="url(#floor)" />
      {[[76, 122, 28], [118, 102, 48], [160, 89, 61], [202, 56, 94]].map(([x, y, h]) => (
        <g key={x} transform={`translate(${x} ${y})`} stroke="white" strokeOpacity=".3" strokeLinejoin="round" strokeWidth=".8">
          <path d={`M-18 0L0 9V${h + 9}L-18 ${h}Z`} fill="url(#front)" />
          <path d={`M18 0L0 9V${h + 9}L18 ${h}Z`} fill="url(#side)" />
          <path d="M0-9 18 0 0 9-18 0Z" fill="url(#top)" />
        </g>
      ))}
      <path d="M20 108 76 83 117 57 153 66 210 20m-21 1 21-1-5 20" stroke="url(#rise)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <use href="#spark" x="69" y="51" />
      <use href="#spark" transform="translate(152 27) scale(.64)" />
      <use href="#spark" transform="translate(234 93) scale(.8)" />
    </svg>
  )
}
