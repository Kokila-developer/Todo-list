import React from "react";

const Footer = () => {
  return (
    <footer className="app-footer">
      <div>© {new Date().getFullYear()} Developed by <strong>Kokila J</strong></div>
      <a
        href="https://github.com/your-username/todo-list-app"
        target="_blank"
        rel="noreferrer"
      >
        GitHub Project
      </a>
    </footer>
  );
};

export default Footer;