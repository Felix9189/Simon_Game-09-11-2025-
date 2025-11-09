// Mảng chứa 4 màu cơ bản
var buttonColours = ["red", "blue", "green", "yellow"];

// Tối ưu: Tải trước tất cả các file âm thanh vào một object
// Việc này giúp âm thanh phát ngay lập tức và tránh lỗi "NotAllowedError"
var sounds = {
    "red": new Audio("sounds/red.mp3"),
    "blue": new Audio("sounds/blue.mp3"),
    "green": new Audio("sounds/green.mp3"),
    "yellow": new Audio("sounds/yellow.mp3"),
    "wrong": new Audio("sounds/wrong.mp3")
};

// gamePattern: Mảng lưu trữ thứ tự màu do máy tính tạo ra
var gamePattern = [];
// userClickedPattern: Mảng lưu trữ thứ tự màu do người dùng nhấn
var userClickedPattern = [];

// Biến "cờ" (flag) để theo dõi trạng thái game (đã bắt đầu hay chưa)
var started = false;
// Biến lưu cấp độ hiện tại
var level = 0;

/*
 * SỰ KIỆN 1: BẮT ĐẦU GAME
 * Lắng nghe sự kiện nhấn phím trên toàn bộ trang
 */
$(document).on("keydown", function() {
    // Chỉ chạy MỘT LẦN nếu game chưa bắt đầu
    if (!started) {
        // Đánh dấu là game đã bắt đầu
        started = true;
        
        // Bắt đầu chuỗi đầu tiên
        nextSequence();
    }
});

/*
 * SỰ KIỆN 2: NGƯỜI DÙNG CLICK VÀO NÚT
 * Lắng nghe sự kiện click trên tất cả các phần tử có class ".btn"
 */
$(".btn").click(function() {
    // Nếu game chưa bắt đầu, không làm gì cả (điều kiện bảo vệ)
    if (!started) return;

    // Lấy 'id' của nút được nhấn (ví dụ: "red", "blue")
    var userChosenColour = $(this).attr("id");
    // Thêm màu người dùng vừa chọn vào mảng của họ
    userClickedPattern.push(userChosenColour);

    // Phát âm thanh tương ứng
    playSound(userChosenColour);
    // Chạy hiệu ứng nhấn nút
    animatePress(userChosenColour);

    // Kiểm tra câu trả lời của người dùng
    // (Truyền vào 'index' của cú click cuối cùng)
    checkAnswer(userClickedPattern.length - 1);
});

/*
 * HÀM TẠO LƯỢT TIẾP THEO (MÁY TÍNH)
 */
function nextSequence() {
    // Reset lại mảng của người dùng cho cấp độ mới
    userClickedPattern = [];

    // Tăng cấp độ và cập nhật tiêu đề
    level++;
    $("#level-title").text("Level " + level);

    // Tạo một số ngẫu nhiên từ 0 đến 3
    var randomNumber = Math.floor(Math.random() * 4);
    // Chọn một màu ngẫu nhiên từ mảng buttonColours
    var randomChosenColour = buttonColours[randomNumber];
    // Thêm màu ngẫu nhiên đó vào chuỗi của máy tính
    gamePattern.push(randomChosenColour);

    // Tạo hiệu ứng chớp sáng cho nút mà máy tính chọn
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    
    // Phát âm thanh cho nút đó
    playSound(randomChosenColour);
}

/*
 * HÀM KIỂM TRA CÂU TRẢ LỜI
 * (currentLevel thực chất là 'index' của cú click gần nhất)
 */
function checkAnswer(currentLevel) {
    // So sánh cú click cuối cùng của người dùng với chuỗi của máy tính ở cùng vị trí
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        
        // Nếu ĐÚNG và người dùng đã hoàn thành chuỗi (nhấn đủ số lần)
        if (userClickedPattern.length === gamePattern.length) {
            // Đợi 1 giây rồi gọi lượt tiếp theo
            setTimeout(function() {
                nextSequence();
            }, 1000);
        }
    } else {
        // Nếu SAI (Game Over)
        playSound("wrong"); // Phát âm thanh "sai"
        
        // Thêm class 'game-over' vào body để làm màn hình chớp đỏ
        $("body").addClass("game-over");
        // Đổi tiêu đề
        $("#level-title").text("Game Over, Press Any Key to Restart");
        $("#level-title").after("<h3 id=level-end>Your Level: " + level + "</h3>");

        // Xóa class 'game-over' sau 200ms
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 200);

        // Gọi hàm reset game
        startOver();
    }
}

/*
 * HÀM RESET GAME (KHI THUA)
 */
function startOver() {
    // Reset lại các biến về trạng thái ban đầu
    // Trình lắng nghe 'keydown' ban đầu sẽ tự động xử lý việc khởi động lại game
    level = 0;
    gamePattern = [];
    started = false;
}

/*
 * HÀM PHÁT ÂM THANH (ĐÃ TỐI ƯU)
 */
function playSound(name) {
    // Lấy ra âm thanh đã được tải sẵn từ object 'sounds'
    var audio = sounds[name];
    
    if (audio) { // Nếu tìm thấy âm thanh
        // Tua âm thanh về 0 (để có thể click nhanh mà vẫn phát)
        audio.currentTime = 0;
        // Phát âm thanh
        audio.play();
    }
}

/*
 * HÀM TẠO HIỆU ỨNG NHẤN NÚT
 */
function animatePress(currentColour) {
    // Thêm class 'pressed' (đã định nghĩa trong CSS)
    $("#" + currentColour).addClass("pressed");
    
    // Xóa class đó sau 100 mili-giây
    setTimeout(function() {
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}