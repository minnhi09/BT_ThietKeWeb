// Lấy phần tử hiển thị
const display = document.getElementById("display");

// Biến lưu trữ trạng thái
let firstNumber = "";
let operator = "";
let secondNumber = "";

// kiểm tra xem liệu rằng người dùng đang nhập số hay bấm nút chức năng: + - * / =
let isOperatorPressed = false;

// Lấy tất cả các nút
const keys = document.querySelector(".calculator-keys");

// Xử lý sự kiện click
keys.addEventListener("click", function (e) {
  const key = e.target;

  // Kiểm tra nếu click vào button
  if (!key.classList.contains("key")) return;

  const action = key.dataset.action;
  const value = key.dataset.value;

  // Xử lý nút số
  if (value !== undefined) {
    handleNumber(value);
  }

  // Xử lý các action
  if (action === "clear") {
    clear();
  } else if (action === "decimal") {
    handleDecimal();
  } else if (action === "calculate") {
    calculate();
  } else if (action) {
    handleOperator(action);
  }
});

// Hàm xử lý nhập số
function handleNumber(num) {
  if (!isOperatorPressed) {
    // Nhập số thứ nhất
    if (firstNumber === "0" || firstNumber === "") {
      firstNumber = num;
    } else {
      // thao tác nối chuỗi "1" + "2" => "12"
      firstNumber += num;
    }

    // cập nhật số hiển thị trên giao diện
    display.textContent = firstNumber;
  } else {
    // Nhập số thứ hai (tương tự ở trên)
    if (secondNumber === "0" || secondNumber === "") {
      secondNumber = num;
    } else {
      secondNumber += num;
    }
    display.textContent = secondNumber;
  }
}

// Hàm xử lý dấu thập phân
function handleDecimal() {
  if (!isOperatorPressed) {
    if (firstNumber === "") {
      firstNumber = "0.";
    } else if (!firstNumber.includes(".")) {
      firstNumber += ".";
    }
    display.textContent = firstNumber;
  } else {
    if (secondNumber === "") {
      secondNumber = "0.";
    } else if (!secondNumber.includes(".")) {
      secondNumber += ".";
    }
    display.textContent = secondNumber;
  }
}

// Hàm xử lý toán tử
function handleOperator(op) {
  if (firstNumber === "") return;

  operator = op;
  isOperatorPressed = true;
}

// Hàm tính toán
function calculate() {
  if (firstNumber === "" || operator === "" || secondNumber === "") {
    alert("Vui lòng nhập dữ liệu hợp lệ");
    return;
  }

  const num1 = parseFloat(firstNumber);
  const num2 = parseFloat(secondNumber);
  let result = 0;

  switch (operator) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      result = num2 !== 0 ? num1 / num2 : "Error";
      break;
    case "modulo":
      result = num1 % num2;
      break;
    case "exponentiation":
      // tính lũy thừa, sử dụng phương thức Power trên thư viện Math
      result = Math.pow(num1, num2);
      break;
  }

  display.textContent = result;

  // Reset để tính toán tiếp
  firstNumber = result.toString();
  operator = "";
  secondNumber = "";
  isOperatorPressed = false;
}

// Hàm xóa (AC)
function clear() {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  isOperatorPressed = false;
  display.textContent = "0";
}
