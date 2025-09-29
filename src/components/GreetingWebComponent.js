// src/GreetingWebComponent.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from '@r2wc/react-to-web-component';
import Greeting from './Greeting';

// 使用 reactToWebComponent 将 React 组件转换为 Web Component 类
const GreetingWebComponent = reactToWebComponent(Greeting, {
  // 定义 props 及其类型，用于属性到 prop 的映射
  props: {
    name: 'string',        // name 属性为字符串类型
    onClick: 'function',   // onClick 属性为函数类型
  },
  // 可选：启用 Shadow DOM，实现样式隔离
  shadow: 'open', // 或 'closed'
});

// 定义自定义元素标签名，确保符合自定义元素命名规范（小写，包含连字符）
customElements.define('greeting-wc', GreetingWebComponent);
