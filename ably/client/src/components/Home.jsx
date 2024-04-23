
import useWebSocket from 'react-use-websocket';
import React, { useEffect, useRef } from 'react';
import throttle from "lodash.throttle"



const renderUsersList = users => {
  return (
    <ul>
      {Object.keys(users).map(uuid => {
        return <li key={uuid}>{JSON.stringify(users[uuid])}</li>
      })}
    </ul>
  )
}

export function Home({ username }) {
  //return <h1>hello, {username}</h1>

  const WS_URL = `ws://127.0.0.1:4000`
  const { sendJsonMessage, lastJsonMessage } = useWebSocket(WS_URL, {
    share: true,
    queryParams: { username }
  })

  
  const THROTTLE = 50//only 50 in 1 sec
  const sendJsonMessageThrottled = useRef(throttle(sendJsonMessage, THROTTLE))

  useEffect(() => {
    //ask serberr to give whatever happnes
    sendJsonMessage({
      x: 0, y: 0
    })
    
    window.addEventListener('mousemove', e => {
      sendJsonMessageThrottled.current({ //limit //to match to useRef
        x: e.clientX,
        y: e.clientY
      })
    })
  }, [])

  if (lastJsonMessage) {
    return <>
      {renderUsersList(lastJsonMessage)}
     
    </>
  }
}