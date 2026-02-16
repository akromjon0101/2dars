
import './App.css'

function App() {

  let a = prompt('your name')
  let b = prompt('your color')

  let date = new Date()
  let day = date.getDate()

  

  console.log(date);
  
  document.querySelector('body').style.background = b
  return (
    <>
  <h1>hello my name is: {a}</h1>
    <h1>{day}</h1>
    </>
  )
}

export default App
