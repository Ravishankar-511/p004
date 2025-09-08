import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';

class App extends Component {
  render() {
    const images = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    return (
      <>
        <header>
          <div className='logo'>Grid Demo</div>
        </header>
        <section>
          {images.map((num) => (
            <div className='card' key={num}>
              <img src={`${num}.jpeg`} alt={`Image 0${num}`} />
              <label>Image 0{num}</label>
            </div>
          ))}
        </section>
        <footer>Copyright @ 2025. All rights reserved.</footer>
      </>
    );
  }
}

export default App;
