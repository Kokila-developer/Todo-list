import React from "react";

const Footer = () => {
  return (
    <footer className="app-footer">
      <p>© {new Date().getFullYear()} Developed by <strong>Kokila J</strong></p>
      <p>
        <a 
          href="https://github.com/Kokila-developer/Todo-List" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          GitHub Repo
        </a>
      </p>
    </footer>
  );
};

export default Footer;
