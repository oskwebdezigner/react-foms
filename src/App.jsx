import React from 'react'
import './App.css'
import Button from './components/Button'
import Input from './components/Input'

const App = () => {
  return (
    <div className='container'>
      <h1>Forms</h1>
      <div className='forms'>
        <div className='signup-form'>
          <h2>Signup Form</h2>
          <div className="single-field">
            <Input inputType={'text'} className={'single-input'} placeholder={'Enter Your Name'} />
          </div>
          <div className="single-field">
            <Input inputType={'email'} className={'single-input'} placeholder={'Enter Your Email'} />
          </div>
          <div className="single-field">
            <Input inputType={'tel'} className={'single-input'} placeholder={'Enter Your Phone Number'} />
          </div>
          <div className="single-field">
            <Input inputType={'password'} className={'single-input'} placeholder={'Enter Your Password'} />
          </div>
          <div className="btnWrapper">
            <Button title={'Submit'} className={'primary-btn'} />
            <Button title={'Cancel'} className={'secondary-btn'} />
          </div>
        </div>

        <div className='login-form'>
          <h2>Login Form</h2>
          
          <div className="single-field">
            <Input inputType={'email'} className={'single-input'} placeholder={'Enter Your Email'} />
          </div>
          <div className="single-field">
            <Input inputType={'password'} className={'single-input'} placeholder={'Enter Your Password'} />
          </div>
          <div className="btnWrapper">
            <Button title={'Submit'} className={'primary-btn'} />
            <Button title={'Cancel'} className={'secondary-btn'} />
          </div>
        </div>

      </div>

    </div>
  )
}

export default App