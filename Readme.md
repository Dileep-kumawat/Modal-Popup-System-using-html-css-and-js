# 🚀 Modal Popup System

A clean, modern, glass-morphism styled modal popup built with **HTML, CSS, and Vanilla JavaScript**.
Lightweight, responsive, and fully interactive : click outside, press **Esc**, or hit the close button to dismiss the modal.

---

## 📸 Preview


![Modal Preview](./preview.png)


---

## 🎥 Demo Video


🎬 Watch Demo: [click to watch](./demo.mp4)


---

## 🌐 Live Demo

🔗 Live Site: [https://dileep-kumawat.github.io/Modal-Popup-System-using-html-css-and-js/](https://dileep-kumawat.github.io/Modal-Popup-System-using-html-css-and-js/)


---

## 📂 Project Structure

```
├── index.html       # Main Application UI  
├── style.css        # UI Styling & Animations  
└── script.js        # Modal Logic & Events  
```

---

## ✨ Features

* 🪟 Smooth sliding modal animation
* 🧊 Glass-morphism UI with blur + gradients
* ⚙️ Close modal by:

  * Clicking outside the container
  * Pressing the **Esc** key
  * Clicking the **Close** button
* 📱 Fully responsive
* 🌙 Beautiful dark theme

---

## 🛠️ Technologies

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla)**

---

## 📜 How It Works

### Opening the Modal

```javascript
openBtn.addEventListener("click", () => {
    modal.style.top = "0";
});
```

### Closing the Modal

```javascript
function closeModal() {
    modal.style.top = "-100%";
}
```

### Close on Outside Click & Escape Key

```javascript
modal.addEventListener("click", (e) => {
    if (!(e.target.matches("#container"))) {
        closeModal();
    }
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        let topValue = getComputedStyle(modal).top;
        if (topValue === "0px") {
            closeModal();
        }
    }
});
```

---

## 🚀 Getting Started

1. Clone the project

   ```bash
   git clone https://github.com/Dileep-kumawat/Modal-Popup-System-using-html-css-and-js.git
   ```
2. Open `index.html` in your browser
3. Click **Open Modal** to test

---

## 📢 Contributing

Feel free to submit pull requests, improvements, or suggestions!

---

## 🧑‍💻 Author

👤 **Dileep kumawat**
- 📧 [dileepkumawat525@gmail.com](mailto:dileepkumawat525@gmail.com)
- 🔗 [LinkedIn](https://www.linkedin.com/in/dileep-kumawat/)

---

## 📄 License

MIT License © 2024 — You
