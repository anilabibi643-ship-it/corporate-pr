export default function Contact() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h2>Contact Us</h2>
      <form style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
        <input type="text" placeholder="Your Name" style={{ padding: "10px" }} />
        <input type="email" placeholder="Your Email" style={{ padding: "10px" }} />
        <textarea placeholder="Your Message" style={{ padding: "10px" }}></textarea>
        <button style={{ background: "#1e3a8a", color: "white", padding: "10px", border: "none" }}>
          Send
        </button>
      </form>
    </div>
  );
}
