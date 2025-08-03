function taoNguoiDung(name, age = 18, role = "user") {
  return {
    name,
    age,
    role
  };
}

console.log(taoNguoiDung("Nguyễn Văn A", 25, "admin"));
console.log(taoNguoiDung("Trần Thị B"));
console.log(taoNguoiDung("Lê Văn C", 30));
