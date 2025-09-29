// src/MyButtonWebComponent.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from "@r2wc/react-to-web-component";
import MyButton from './MyButton';

// 使用 reactToWebComponent 将 React 组件转换为 Web Component 类
const WebMyButton = reactToWebComponent(MyButton, {
  props: {
    // 指定 props 类型
    text: 'string',
    // onClick: Function,
    // disabled: Boolean,
  },
  shadow: true, // 使用 Shadow DOM 封装
});

// 定义自定义元素
customElements.define('my-button-web', WebMyButton);

export default WebMyButton;
