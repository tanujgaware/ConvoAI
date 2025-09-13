import React from 'react'
import ChatContainer from './ChatContainer.jsx'
import History from './History.jsx'
import { useState ,useEffect} from 'react'
import "../styles/Container.css"
const Container = ({ setMsgArray, msgArray, checkHistory, handleChat, history, user, isAuthenticated,  }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [])
  return (
    <div className="customcontainer">
      {!isMobile && (
          <History
            setMsgArray={setMsgArray}
            checkHistory={checkHistory}
            history={history}
            user={user}
            isAuthenticated={isAuthenticated}
            handleChat={handleChat}
          />
      )}
      <ChatContainer
        msgArray={msgArray}
        setMsgArray={setMsgArray}
        checkHistory={checkHistory}
        user={user}
        isAuthenticated={isAuthenticated} 
      />
    </div>
  )
}

export default Container