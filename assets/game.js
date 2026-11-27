        const modal        = document.getElementById('game-modal');
        const modalContainer = document.getElementById('modal-container');
        const canvas       = document.getElementById('gameCanvas');
        const ctx          = canvas.getContext('2d');
        const scoreEl      = document.getElementById('game-score');
        const gameOverScreen = document.getElementById('game-over');
        const finalScoreEl = document.getElementById('final-score');
        const gameTitle    = document.getElementById('game-title');
        const gameInstructions = document.getElementById('game-instructions');

        let gameLoopId;
        let isPlaying    = false;
        let score        = 0;
        let frameCount   = 0;
        let speed        = 3;
        let currentGameType = 1;
        let player       = {};
        let obstacles    = [];
        let ropes        = [];
        let isHolding    = false;

        // ── Resize canvas ────────────────────────────────────────────────────
        function resizeCanvas() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width  = rect.width;
            canvas.height = rect.height;
            if (currentGameType === 1) {
                ropes = [canvas.width * 0.2, canvas.width * 0.5, canvas.width * 0.8];
            }
        }
        window.addEventListener('resize', () => { if (isPlaying) resizeCanvas(); });

        // ── Khởi động game ───────────────────────────────────────────────────
        function startGame(type) {
            currentGameType = type;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            gameOverScreen.classList.add('hidden');
            gameOverScreen.classList.remove('flex');

            if (type === 1) {
                gameTitle.innerText = "Khỉ LEO DÂY";
                gameTitle.className = "font-black text-green-600 font-pixel text-[12px] md:text-[14px]";
                modalContainer.className = "bg-white rounded-3xl shadow-2xl relative w-full max-w-sm max-h-[95vh] flex flex-col border-4 border-green-500";
                gameInstructions.innerHTML = `💻 Bấm <kbd class="bg-white border px-1 rounded">←</kbd><kbd class="bg-white border px-1 rounded">→</kbd> để né.&nbsp; 📱 Chạm nửa trái/phải màn hình.`;
            } else if (type === 2) {
                gameTitle.innerText = "Lạc đà Sa mạc";
                gameTitle.className = "font-black text-orange-500 font-pixel text-[12px] md:text-[14px]";
                modalContainer.className = "bg-white rounded-3xl shadow-2xl relative w-full max-w-sm max-h-[95vh] flex flex-col border-4 border-orange-400";
                gameInstructions.innerHTML = `💻 Bấm <kbd class="bg-white border px-1 rounded">Space / ↑</kbd> để nhảy.&nbsp; 📱 Chạm màn hình để nhảy.`;
            } else if (type === 3) {
                gameTitle.innerText = "HUGO TRỰC THĂNG";
                gameTitle.className = "font-black text-indigo-600 font-pixel text-[12px] md:text-[14px]";
                modalContainer.className = "bg-white rounded-3xl shadow-2xl relative w-full max-w-sm max-h-[95vh] flex flex-col border-4 border-indigo-500";
                gameInstructions.innerHTML = `💻 Nhấn giữ <kbd class="bg-white border px-1 rounded">Space / ↑</kbd> để bay lên.&nbsp; 📱 Chạm & giữ màn hình để bay lên.`;
            }

            resizeCanvas();
            initGameState(type);
            score = 0; frameCount = 0; isPlaying = true; isHolding = false;
            scoreEl.innerText = 0;
            cancelAnimationFrame(gameLoopId);
            gameLoop();
        }

        function initGameState(type) {
            obstacles = [];
            speed = 4;
            if (type === 1) {
                player = { rope: 1, y: canvas.height - 80, size: 30, emoji: '🐒' };
            } else if (type === 2) {
                const groundY = canvas.height - 55;
                player = {
                    x: 70, y: groundY,
                    vy: 0,
                    gravity: 0.55,
                    jumpPower: -11,
                    ground: groundY,
                    size: 28,
                    // Lạc đà chạy sang PHẢI → emoji 🐪 mặc định nhìn sang phải ✔
                    // nhưng chướng ngại vật (xương rồng) đến từ bên phải → ta flip canvas
                    // để lạc đà luôn nhìn đúng hướng chuyển động
                    facingRight: true
                };
            } else if (type === 3) {
                player = {
                    x: 70, y: canvas.height / 2,
                    vy: 0,
                    gravity: 0.28,   // rơi xuống (vy tăng dần)
                    lift: -0.7,      // FIX: âm → khi giữ vy giảm (bay LÊN)
                    size: 28,
                    emoji: '🚁'
                };
            }
        }

        function closeGame() {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            isPlaying = false;
            cancelAnimationFrame(gameLoopId);
        }

        // ── Spawn chướng ngại vật ────────────────────────────────────────────
        function spawnObstacle() {
            if (currentGameType === 1) {
                const rope  = Math.floor(Math.random() * 3);
                const emoji = Math.random() > 0.5 ? '🕷️' : '🦅';
                obstacles.push({ rope, y: -50, size: 25, emoji });
            } else if (currentGameType === 2) {
                // Xương rồng đến từ bên phải, y = mặt đất
                obstacles.push({ x: canvas.width + 40, y: player.ground, size: 26, emoji: '🌵' });
            } else if (currentGameType === 3) {
                const y     = Math.random() * (canvas.height - 120) + 60;
                const emoji = Math.random() > 0.3 ? '☁️' : '⚡';
                obstacles.push({ x: canvas.width + 40, y, size: 28, emoji });
            }
        }

        // ── Vẽ khung hình ───────────────────────────────────────────────────
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if (currentGameType === 1) {
                // Nền bầu trời
                ctx.fillStyle = '#87CEEB';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                // Dây leo
                ctx.strokeStyle = '#2E8B57'; ctx.lineWidth = 6;
                ropes.forEach(x => {
                    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
                });
                ctx.font = `${player.size * 1.4}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText(player.emoji, ropes[player.rope], player.y);
                obstacles.forEach(obs => {
                    ctx.font = `${obs.size * 1.4}px Arial`;
                    ctx.fillText(obs.emoji, ropes[obs.rope], obs.y);
                });

            } else if (currentGameType === 2) {
                // Nền sa mạc
                ctx.fillStyle = '#FDE68A';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                // Mặt đất
                ctx.fillStyle = '#D97706';
                ctx.fillRect(0, player.ground + player.size * 0.6, canvas.width, canvas.height);

                // Vẽ lạc đà flip sang PHẢI (🐪 mặc định nhìn trái → mirror)
                ctx.font = `${player.size * 1.6}px Arial`;
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.save();
                ctx.translate(player.x, player.y);
                ctx.scale(-1, 1);           // mirror ngang
                ctx.fillText('🐪', 0, 0);
                ctx.restore();

                // Xương rồng chạy từ phải qua trái, vẽ bình thường
                obstacles.forEach(obs => {
                    ctx.font = `${obs.size * 1.6}px Arial`;
                    ctx.fillText(obs.emoji, obs.x, obs.y);
                });

            } else if (currentGameType === 3) {
                // Nền đêm có sao
                ctx.fillStyle = '#1E3A8A';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                // Vài ngôi sao đơn giản
                ctx.fillStyle = 'rgba(255,255,255,0.5)';
                for (let i = 0; i < 20; i++) {
                    ctx.fillRect((i * 73 + 11) % canvas.width, (i * 47 + 7) % canvas.height, 2, 2);
                }

                // Vẽ máy bay flip sang PHẢI (🚁 mặc định nhìn trái → mirror)
                ctx.font = `${player.size * 1.6}px Arial`;
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.save();
                ctx.translate(player.x, player.y);
                ctx.scale(-1, 1);           // mirror ngang
                ctx.fillText('🚁', 0, 0);
                ctx.restore();

                obstacles.forEach(obs => {
                    ctx.font = `${obs.size * 1.6}px Arial`;
                    ctx.fillText(obs.emoji, obs.x, obs.y);
                });
            }
        }

        // ── Cập nhật logic ───────────────────────────────────────────────────
        function update() {
            frameCount++;
            const spawnRate = Math.max(28, 90 - Math.floor(score / 10));
            if (frameCount % spawnRate === 0) spawnObstacle();
            speed = 4 + Math.floor(score / 300);

            if (currentGameType === 1) {
                for (let i = obstacles.length - 1; i >= 0; i--) {
                    obstacles[i].y += speed;
                    if (obstacles[i].rope === player.rope &&
                        Math.abs(obstacles[i].y - player.y) < player.size + obstacles[i].size - 5) {
                        return gameOver();
                    }
                    if (obstacles[i].y > canvas.height + 50) obstacles.splice(i, 1);
                }

            } else if (currentGameType === 2) {
                // Vật lý nhảy
                player.vy += player.gravity;
                player.y  += player.vy;
                if (player.y > player.ground) { player.y = player.ground; player.vy = 0; }

                for (let i = obstacles.length - 1; i >= 0; i--) {
                    obstacles[i].x -= speed;
                    // Va chạm hình tròn (bán kính bớt 8px để dễ chơi hơn)
                    const dist = Math.hypot(obstacles[i].x - player.x, obstacles[i].y - player.y);
                    if (dist < player.size + obstacles[i].size - 8) return gameOver();
                    if (obstacles[i].x < -60) obstacles.splice(i, 1);
                }

            } else if (currentGameType === 3) {
                // ── FIX PHYSICS MÁY BAY ──
                // Nhấn giữ → lift âm → vy giảm → bay LÊN
                // Thả ra  → gravity dương → vy tăng → rơi XUỐNG
                if (isHolding) player.vy += player.lift;   // lift < 0 → bay lên
                else           player.vy += player.gravity; // gravity > 0 → rơi xuống

                player.vy  = Math.max(-8, Math.min(8, player.vy)); // giới hạn tốc độ
                player.vy *= 0.92; // air friction nhẹ
                player.y  += player.vy;

                // Chạm trần hoặc sàn → game over
                if (player.y > canvas.height - player.size || player.y < player.size) return gameOver();

                for (let i = obstacles.length - 1; i >= 0; i--) {
                    obstacles[i].x -= speed;
                    const dist = Math.hypot(obstacles[i].x - player.x, obstacles[i].y - player.y);
                    if (dist < player.size + obstacles[i].size - 8) return gameOver();
                    if (obstacles[i].x < -60) obstacles.splice(i, 1);
                }
            }

            score++;
            if (score % 10 === 0) scoreEl.innerText = Math.floor(score / 10);
        }

        function gameOver() {
            isPlaying = false;
            gameOverScreen.classList.remove('hidden');
            gameOverScreen.classList.add('flex');
            finalScoreEl.innerText = Math.floor(score / 10);
        }

        function gameLoop() {
            if (!isPlaying) return;
            update();
            draw();
            gameLoopId = requestAnimationFrame(gameLoop);
        }

        // ── ĐIỀU KHIỂN ──────────────────────────────────────────────────────
        window.addEventListener('keydown', (e) => {
            if (!isPlaying) return;
            if (currentGameType === 1) {
                if (e.key === 'ArrowLeft'  && player.rope > 0) player.rope--;
                if (e.key === 'ArrowRight' && player.rope < 2) player.rope++;
            } else if (currentGameType === 2) {
                if ((e.key === ' ' || e.key === 'ArrowUp') && player.y >= player.ground)
                    player.vy = player.jumpPower;
            } else if (currentGameType === 3) {
                if (e.key === ' ' || e.key === 'ArrowUp') isHolding = true;
            }
            if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
        });

        window.addEventListener('keyup', (e) => {
            if (currentGameType === 3 && (e.key === ' ' || e.key === 'ArrowUp')) isHolding = false;
        });

        canvas.addEventListener('touchstart', (e) => {
            if (!isPlaying) return;
            e.preventDefault();
            const rect   = canvas.getBoundingClientRect();
            const touchX = e.touches[0].clientX - rect.left;
            if (currentGameType === 1) {
                if (touchX < canvas.width / 2 && player.rope > 0) player.rope--;
                else if (touchX >= canvas.width / 2 && player.rope < 2) player.rope++;
            } else if (currentGameType === 2) {
                if (player.y >= player.ground) player.vy = player.jumpPower;
            } else if (currentGameType === 3) {
                isHolding = true;
            }
        }, { passive: false });

        canvas.addEventListener('touchend',  () => { if (currentGameType === 3) isHolding = false; });
        canvas.addEventListener('mousedown', (e) => {
            if (!isPlaying) return;
            if (currentGameType === 2 && player.y >= player.ground) player.vy = player.jumpPower;
            if (currentGameType === 3) isHolding = true;
        });
        window.addEventListener('mouseup',   () => { if (currentGameType === 3) isHolding = false; });
    
window.addEventListener('keydown', e => { if(e.key === 'Escape' && !modal.classList.contains('hidden')) closeGame(); });
window.addEventListener('blur', () => { isHolding = false; });
canvas.addEventListener('touchcancel', () => { isHolding = false; });
