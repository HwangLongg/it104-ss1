function tinhTongMang(...dsMang) {
  const ketQua = dsMang.map(mang => {
    return mang.reduce((tong, giaTri) => tong + giaTri, 0);
  });
  return ketQua;
}

console.log(tinhTongMang([1, 2, 3], [4, 5], [10], [7, 8, 9]));
