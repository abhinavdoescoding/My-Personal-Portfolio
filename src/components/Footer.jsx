import React from 'react';
import '../styles/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <span>© {currentYear} Abhinav Kumar</span>
      <span>DOB: 25 Dec 2003 · Lalitpur, Nepal</span>
      <span>Designed & Built with care</span>
    </footer>
  );
};

export default Footer;