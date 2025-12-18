function App() {
  const name = "Nguyễn Hoàng Sơn";
  const age = 22;
  const job = "Lập trình viên Fullstack";
  const hobbies = ["Lập trình", "Nghe nhạc", "Chơi game", "Du lịch"];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Thông tin cá nhân</h1>

      <p><b>Tên:</b> {name}</p>
      <p><b>Tuổi:</b> {age}</p>
      <p><b>Nghề nghiệp:</b> {job}</p>

      <p><b>Sở thích:</b></p>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
