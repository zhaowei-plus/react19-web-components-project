// src/components/Greeting.jsx
import React, { useState } from 'react'

// 定义组件属性接口
const Greeting = ({ name, onClick }) => {
  const [count, setCount] = useState(0)
  const handleClick = () => {
    setCount(count + 1)

    const params = {
      Action: 'HighThreat.HighThreatHistoryQuery',
    }

    const url = '/anDengAPI'

    fetch(url, {
      method: 'POST', // 请求方法
      headers: {
        'Content-Type': 'application/json', // 告诉服务器发送的是 JSON
      },
      body: JSON.stringify(params), // 将对象转为 JSON 字符串
    }).then(data => {
        // 处理返回的数据（如 JSON 对象）
        console.log(data.json())
    }).catch(error => {
        // 处理错误（网络错误、HTTP 错误等）
        console.error('Fetch error:', error)
    })

    onClick?.()
  }

  return (
    <div
      style={{
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
      }}
    >
      <h2>
        Hello, {name} {count}!
      </h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  )
}

export default Greeting
