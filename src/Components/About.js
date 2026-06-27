import React, { useState } from 'react';

export default function About() {
  const [myStyle, setMyStyle] = useState({
    color: 'white',
    backgroundColor: 'black',
  });

  const [btnText, setBtnText] = useState('Enable Light Mode');

  const toggleStyle = () => {
    if (myStyle.color === 'white') {
      setMyStyle({
        color: 'black',
        backgroundColor: 'white',
      });
      setBtnText('Enable Dark Mode');
    } else {
      setMyStyle({
        color: 'white',
        backgroundColor: 'black',
      });
      setBtnText('Enable Light Mode');
    }
  };

  return (
    <div className="container my-3">
      <h1 className="my-3" style={myStyle}>
        About TextUtils
      </h1>

      <div className="accordion" id="accordionExample">

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              Text Analysis
            </button>
          </h2>

          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <strong>TextUtils provides powerful text analysis features.</strong>
              <br />
              Users can count words and characters, estimate reading time,
              and preview text in real-time. These features help students,
              writers, content creators, and professionals analyze their text
              quickly and efficiently.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              Text Editing Tools
            </button>
          </h2>

          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <strong>TextUtils offers a variety of text manipulation tools.</strong>
              <br />
              Users can convert text to uppercase or lowercase, capitalize
              words, remove extra spaces, reverse text, copy, cut, paste,
              clear text, and download content as a TXT file. These tools
              make text editing simple and productive.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Technology Stack
            </button>
          </h2>

          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <strong>Built using modern web technologies.</strong>
              <br />
              TextUtils is developed using React.js, JavaScript, HTML,
              CSS, and Bootstrap. The project demonstrates component-based
              architecture, React Hooks, routing with React Router,
              responsive design, and interactive user interfaces.
            </div>
          </div>
        </div>

      </div>

      <div className="container my-3">
        <button
          onClick={toggleStyle}
          type="button"
          className="btn btn-primary"
        >
          {btnText}
        </button>
      </div>
    </div>
  );
}