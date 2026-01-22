function getCareer() {
  // Lấy dữ liệu người dùng chọn
  const personality = document.getElementById("personality").value;
  const interest = document.getElementById("interest").value;

  // Nếu chưa chọn đủ
  if (personality === "" || interest === "") {
    document.getElementById("result").innerText =
      "⚠️ Chưa đủ thông tin !";
    return;
  }

  let career = "";

  // Logic hướng nghiệp
  if (personality === "logic" && interest === "tech") {
    career = "Lập trình viên / Kỹ sư phần mềm 💻";
  } 
  else if (personality === "creative" && interest === "art") {
    career = "Designer / Content Creator 🎨";
  } 
  else if (personality === "social" && interest === "people") {
    career = "Marketing / Nhân sự / Tư vấn 🤝";
  } 
  else {
    career = "Quản lý / Giáo dục / Nghề đa lĩnh vực 🌍";
  }

  // Hiển thị kết quả
  document.getElementById("result").innerText =
    "✨ Nghề nghiệp gợi ý: " + career;
}
