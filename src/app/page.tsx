export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#1e3a8a", color: "white", padding: "15px" }}>
        <h1>Corporate & Communication</h1>
      </header>

      <main style={{ display: "flex", alignItems: "center", padding: "20px" }}>
        
        {/* Left Side Text */}
        <div style={{ flex: 1, paddingRight: "20px" }}>
          <h2>Welcome to Our Corporate Website</h2>
          <p>
            We help companies grow with professional communication strategies 
            and innovative solutions for the modern business world.
          </p>
        </div>

        {/* Right Side Small Banner */}
        <div style={{ flex: "0 0 300px" }}>
          <img 
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80" 
            alt="Corporate Banner" 
            style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
          />
        </div>
      </main>
    </div>
  );
}
