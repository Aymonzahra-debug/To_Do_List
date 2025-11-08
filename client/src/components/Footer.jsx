const Footer = ({ className = "justify-center ml-4 mt-5 items-center" }) => {
  return (
    <p className={className}>
      &copy; {new Date().getFullYear()}{" "}
      {document.querySelector("title").innerText}
    </p>
  );
};

export default Footer;
