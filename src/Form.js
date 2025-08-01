import React from 'react';
import './bg.css'

export function Form(){
return(
    <div className='form'>
        <center><h1>Please Donate</h1></center>
        Name: <input type="text" placeholder="Enter your name" />
        <br />
        Amount: <input type='number' placeholder="Enter Amount" /> <br/>
        <center><button type='submit'>DONATE</button></center>
    </div>
    );

}

export default Form;
