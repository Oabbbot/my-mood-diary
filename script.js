// 读取本地存储的数据
let logs = JSON.parse(localStorage.getItem("moodLogs")) || [];

// 页面加载时显示记录
window.onload = function() {
    const logList = document.getElementById("log");
    logs.forEach(log => {
        const li = document.createElement("li");
        li.textContent = log;
        logList.appendChild(li);
    });
};

// 保存心情的函数
function saveMood(mood) {
    const now = new Date();
    const logEntry = now.toLocaleString() + " - " + mood;
    
    logs.unshift(logEntry); // 把新记录插在最前面
    
    // 保存到手机本地
    localStorage.setItem("moodLogs", JSON.stringify(logs));
    
    // 立即在页面上显示新记录
    const logList = document.getElementById("log");
    const li = document.createElement("li");
    li.textContent = logEntry;
    logList.insertBefore(li, logList.firstChild);
    
    // 弹窗提示
    alert("已记录：" + mood);
}