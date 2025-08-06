import { useState } from 'react';
import './App.css'

function App() {
  let [fname, setFname] = useState('');
  let [lname, setLname] = useState('');
  let [gmail, setGmail] = useState('');
  let [number, setNumber] = useState('');
  let [gender, setGender] = useState('');
  let [subject, setSubject] = useState([]);
  let [file, setFile] = useState('');
  let [url, setUrl] = useState('');
  let [opt, setOpt] = useState('');
  let [about, setAbout] = useState('');
  const reset = () => {
    location.reload();
  }
  const showData = (e) => {
    e.preventDefault();
    alert("you form is submitted successfully");
    location.reload();
  }

  const addSubject = (e) => {
    if (!subject.includes(e)) {
      setSubject(subject += e);
      console.log(subject);
    }
    else {
      if (e == "english" || e == "maths" || e == "physics") {
        setSubject('');
      }
    }
  }
  return (
    <div className='box'>
      <h1 className='heading'>Form in React</h1>
      <form onSubmit={showData}>
        <div className='div'>
          <p>First Name*</p>
          <input type='text' onChange={(e) => setFname(e.target.value)} placeholder='Enter First Name' />
        </div>
        <div className='div'>
          <p>Last Name*</p>
          <input type='text' onChange={(e) => setLname(e.target.value)} placeholder='Enter Last Name' />
        </div>
        <div className='div'>
          <p>Enter Email*</p>
          <input type='email' onChange={(e) => setGmail(e.target.value)} placeholder='Enter Email' />
        </div>
        <div className='div'>
          <p>Contact*</p>
          <input type='text' onChange={(e) => setNumber(e.target.value)} placeholder='Enter Mobile Number' />
        </div>
        <div className='div1'>
          <p>Gender*</p>
          <div className='div2'>
            <div className='male'>
              <label htmlFor='male'><input onClick={(e) => setGender(e.target.value)} id='male' value="male" type='radio' name='male' />  Male</label>
            </div>
            <div className='female'>
              <label htmlFor='female'> <input id='female' onClick={(e) => setGender(e.target.value)} value="female" type='radio' name='female' />  Female</label>

            </div>
            <div className='other'>
              <label htmlFor='other'><input id='other' onClick={(e) => setGender(e.target.value)} value="other" type='radio' name='other' />  Other</label>

            </div>
          </div>

        </div>
        <div className='div1'>
          <p>Your Best Subject*</p>
          <div className='div2'>
            <div className='male'>
              <label htmlFor='english'><input id='english' onChange={(e) => addSubject(e.target.value)} type='checkbox' name='english' value={'english'} />  English</label>
            </div>
            <div className='female'>
              <label htmlFor='maths'> <input id='maths' onChange={(e) => addSubject(e.target.value)} type='checkbox' name='maths' value={'maths'} />  Maths</label>

            </div>
            <div className='other'>
              <label htmlFor='physics'><input id='physics' onChange={(e) => addSubject(e.target.value)} type='checkbox' name='physics' value={'physics'} />  Physics</label>
            </div>
          </div>

        </div>

        <div className='div'>
          <p>Upload Resume*</p>
          <input type='file' onChange={(e) => setFile(e.target.value)} id='file' />
        </div>
        <div className='div'>
          <p>Enter URL*</p>
          <input type='text' onChange={(e) => setUrl(e.target.value)} placeholder='Enter Url' />
        </div>
        <div className='div'>
          <p>Select your choice*</p>
          <select name="" onChange={(e) => setOpt(e.target.value)} id="">
            <option value="none">Select your Ans</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Middle East">Middle East</option>
          </select>
        </div>
        <div className='div'>
          <p>About</p>
          <textarea name="about" id='about' onChange={(e) => setAbout(e.target.value)} placeholder='About your self' rows="5" cols="36"></textarea>
        </div>
        <div className='div'>
          <p>Submit OR Reset</p>
          <div className='div4'>
            <button className='btn' onClick={reset}>Reset</button>
            <button className='btn'>Submit</button>
          </div>
        </div>
      </form>
    </div >
  )
}

export default App
