import React from 'react'
import './App.css'
import Title from './Title.jsx'

// function Title(){
//   return (
//     <h2>This is my heading</h2>
//   );
// }
function Descreption() {
  return (
    <p>This is my Descrption.</p>
  );
}
function App() {
  //let option1=["hi-jack","meeting","execute"];
  //let option2 = { a: "tech", b: "fast" };
  return (
    <>
      <Title title="pen" price={2000} feature1={["hi-jack","meeting","execute"]} feature2={{ a: "tech", b: "fast" }} />
    </>
  );
}

export default App;
