function kiemTraChanLe(n) {
  if (typeof n !== 'number' || isNaN(n)) {
    return "Không phải là số.";
  }

  if (!Number.isInteger(n)) {
    return "Không phải là số nguyên.";
  }

  if (n % 2 === 0) {
    return `${n} là số chẵn.`;
  } else {
    return `${n} là số lẻ.`;
  }
}


console.log(kiemTraChanLe(4));     
console.log(kiemTraChanLe(7));    
console.log(kiemTraChanLe("abc"));
console.log(kiemTraChanLe(3.5));   
