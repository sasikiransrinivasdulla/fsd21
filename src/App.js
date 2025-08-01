import React from 'react';
import './App.css';
import Bgvideo from './Bgvideo';
import Bgimg from './Bgimg';
import Form from './Form';
import Footer from './Footer';
import Lpara from './Lpara';
import Rpara from './Rpara';


export function App() {
    return(
        <div>
          <Bgvideo />
          <Bgimg />
          <Form />
          <Footer />
          <Lpara />
          <Rpara />
        </div>
          );
}   

export default App;