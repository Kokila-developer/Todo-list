import React from "react";

const Footer = () => {
  return (
    <footer className="app-footer">
      <div>© {new Date().getFullYear()} Developed by <strong>Kokila J</strong></div>
     <p>
  <a 
    href="https://github.com/Kokila-developer/Todo-List-App" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    GitHub Repo
  </a> 
  {" | "}
  <a 
    href="https://cheerful-pony-f70829.netlify.app" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    Live Demo
  </a>
</p>

    </footer>
  );
};

export default Footer;