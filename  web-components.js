import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from '@r2wc/react-to-web-component';
import MyButton from './src/components/MyButton';

// 1. 转换React组件为Web Component类
const WebMyButton = reactToWebComponent(MyButton, {
  // 2. 指定props映射（必填）
  props: {
    text: 'string',      // text属性为字符串类型
    onClick: 'function', // onClick属性为函数类型
    disabled: 'boolean'  // disabled属性为布尔类型
  }
});

// 3. 定义自定义元素（标签名为'web-my-button'）
customElements.define('web-my-button', WebMyButton);
