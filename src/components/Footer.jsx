function Footer() {
  return (
    <footer style={{
      textAlign: "center",
      padding: "20px",
      marginTop: "50px",
      borderTop: "1px solid #ddd"
    }}>
      
      <h3>Rutwik Kale</h3>

      <p>Java Full Stack Developer</p>

      <a href="https://github.com/rutwikkale">
        GitHub
      </a>
      {" | "}

      <a href="https://linkedin.com/in/rutwik-kale-416728264">
        LinkedIn
      </a>

      <p>
        Email: rkale7772@gmail.com
      </p>

      <p>
        © {new Date().getFullYear()} All Rights Reserved
      </p>

    </footer>
  );
}

export default Footer;