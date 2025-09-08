import React from "react";
import HTMLFlipBook from "react-pageflip";
import "./ComicBookView.css";

function ComicBookViewer() {
  return (
    <div className="comic-book-container">
      <HTMLFlipBook width={400} height={600} showCover={true}>
        <div className="page">Home</div>
//        <div className="page">About</div>
        <div className="page">Shop</div>
        <div className="page">Checkout</div>
      </HTMLFlipBook>
    </div>
  );
}

export default ComicBookViewer;
