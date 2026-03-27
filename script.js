document.addEventListener("DOMContentLoaded", () => {
    // 處理圓弧進度條 (專業技能)
    const skillItems = document.querySelectorAll(".list-skill .skill-item");
    skillItems.forEach(item => {
        const percent = item.getAttribute("data-percent");
        const canvas = document.createElement("canvas");
        canvas.width = 100;
        canvas.height = 100;
        item.prepend(canvas);

        const ctx = canvas.getContext("2d");
        const center = 50;
        const radius = 40;

        // 背景圓環
        ctx.beginPath();
        ctx.arc(center, center, radius, 0, Math.PI * 2);
        ctx.strokeStyle = "#444";
        ctx.lineWidth = 8;
        ctx.stroke();

        // 進度圓弧
        ctx.beginPath();
        ctx.arc(center, center, radius, -Math.PI / 2, (-Math.PI / 2) + (Math.PI * 2 * (percent / 100)));
        ctx.strokeStyle = "#fff176"; // 檸檬黃圓環
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.stroke();

        // 文字百分比
        ctx.fillStyle = "#fff";
        ctx.font = "bold 20px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(percent + "%", center, center);
    });

    // 處理長條進度條 (程式技能)
    const programBars = document.querySelectorAll(".listProgram li");
    programBars.forEach(li => {
        const percent = li.getAttribute("data-percent");
        li.querySelector(".bar").style.setProperty("--w", percent + "%");
    });
});