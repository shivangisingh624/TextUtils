import React, { useState } from 'react';

export default function Textform(props) {
  const [text, setText] = useState('');

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase", "success");
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase", "success");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      props.showAlert("Copied to Clipboard!", "success");
    } catch (error) {
      props.showAlert("Failed to Copy!", "danger");
    }
  };

  const handleCut = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setText('');
      props.showAlert("Text Cut Successfully!", "success");
    } catch (error) {
      props.showAlert("Failed to Cut!", "danger");
    }
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(text + clipboardText);
      props.showAlert("Text Pasted Successfully!", "success");
    } catch (error) {
      props.showAlert("Failed to Paste!", "danger");
    }
  };

  const handleClearClick = () => {
    setText('');
    props.showAlert("Text Cleared Successfully!", "success");
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/\s+/).join(" ");
    setText(newText);
    props.showAlert("Extra Spaces Removed!", "success");
  };

  const handleCapitalize = () => {
    let newText = text
      .toLowerCase()
      .split(" ")
      .map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");

    setText(newText);
    props.showAlert("Text Capitalized!", "success");
  };

  const handleReverse = () => {
    let newText = text.split("").reverse().join("");
    setText(newText);
    props.showAlert("Text Reversed!", "success");
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });

    element.href = URL.createObjectURL(file);
    element.download = "textutils.txt";

    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    props.showAlert("File Downloaded!", "success");
  };

  const handleSpeak = () => {
    if (text.trim() === '') {
      props.showAlert("Please enter some text!", "warning");
      return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);

    props.showAlert("Reading Text...", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const wordCount = text.split(/\s+/).filter((word) => word.length !== 0).length;

  return (
    <>
      <div
        className="container"
        style={{
          color: props.mode === 'dark' ? 'white' : 'black'
        }}
      >
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            id="myBox"
            rows="10"
            style={{
              backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
              color: props.mode === 'dark' ? 'white' : 'black'
            }}
          ></textarea>
        </div>

        <button className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>
          Uppercase
        </button>

        <button className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>
          Lowercase
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={handleCopy}>
          Copy
        </button>

        <button className="btn btn-warning mx-1 my-1" onClick={handleCut}>
          Cut
        </button>

        <button className="btn btn-info mx-1 my-1" onClick={handlePaste}>
          Paste
        </button>

        <button className="btn btn-secondary mx-1 my-1" onClick={handleExtraSpaces}>
          Remove Spaces
        </button>

        <button className="btn btn-dark mx-1 my-1" onClick={handleCapitalize}>
          Capitalize
        </button>

        <button className="btn btn-danger mx-1 my-1" onClick={handleReverse}>
          Reverse
        </button>

        <button className="btn btn-success mx-1 my-1" onClick={handleDownload}>
          Download TXT
        </button>

        <button className="btn btn-warning mx-1 my-1" onClick={handleSpeak}>
          Speak
        </button>

        <button className="btn btn-danger mx-1 my-1" onClick={handleClearClick}>
          Clear
        </button>
      </div>

      <div
        className="container my-3"
        style={{
          color: props.mode === 'dark' ? 'white' : 'black'
        }}
      >
        <h2>Your Text Summary</h2>

        <p>
          <strong>{wordCount}</strong> words and{" "}
          <strong>{text.length}</strong> characters
        </p>

        <p>
          <strong>{(0.008 * wordCount).toFixed(2)}</strong> Minutes Read
        </p>

        <h2>Preview</h2>

        <p>
          {text.length > 0
            ? text
            : "Enter something in the textbox above to preview it here"}
        </p>
      </div>
    </>
  );
}