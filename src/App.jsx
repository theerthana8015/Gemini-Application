import { useState } from 'react'
import './App.css'
import ChatInput from './components/ChatInput'
import ChatResponse from './components/ChatResponse'
import { fetchChatResponse } from './services/api'

function App() {
  const [response,setResponse] = useState(null);
  const[loading,setLoading]=useState(false);

  const handleQuestionSubmit=async(question) =>{
        setLoading(true);
        setResponse(null);
        try{
            //await
            const apiResponse=await fetchChatResponse(question);
            setResponse(apiResponse);
        }catch(error){

          alert("Failed to get the response")
        }finally{
          setLoading(false);
        }
  }

if (loading) {
  return <h1 className="text-center mt-4">Loading...</h1>;
}


  return (
    <div className='App'>
     <header className='bg-primary text-white text-center py-4'>
     <h1>Gemini ChatBot</h1>
     </header>
     <ChatInput onSubmit={handleQuestionSubmit}/>
      <ChatResponse response={response}/>
      {/* RESPONSE*/}
       
    </div>
  )
}

export default App
