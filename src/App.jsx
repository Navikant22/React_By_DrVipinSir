import React from 'react'
import React from './components/body'
import React from './components/footer'
import React from './components/header'



const App = () => {
  return (
    <div className='container'>
      <Header/>
      <Router>
        <Route path="/" element={<Body/>}/>
        {/* <Route path="/r" element={<Counter/>}/> */}
        <Route path="/header" element={<Header/>}/>
        <Route path="/footer" element={<Footer/>}/>

      </Router>
     
      <footer/>
    </div>
  )
}

export default App