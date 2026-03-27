/* ===========================
   THEME TOGGLE
   =========================== */
(function () {
    const html = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const saved = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', saved);
    setIcon(saved);
    toggle.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        setIcon(next);
    });
    function setIcon(t) { icon.className = t === 'dark' ? 'fas fa-sun' : 'fas fa-moon'; }
})();

/* ===========================
   TYPING EFFECT
   =========================== */
(function () {
    const el = document.getElementById('typingText');
    const phrases = [
        'AI/ML Researcher',
        'Statistician',
        'Interpretable AI Enthusiast',
        'M.Tech @ IIT Madras',
        'Building Intelligent Systems',
    ];
    let pi = 0, ci = 0, deleting = false, speed = 70;
    function tick() {
        const word = phrases[pi];
        if (deleting) { el.textContent = word.substring(0, --ci); speed = 35; }
        else { el.textContent = word.substring(0, ++ci); speed = 70; }
        if (!deleting && ci === word.length) { speed = 2200; deleting = true; }
        else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; speed = 350; }
        setTimeout(tick, speed);
    }
    tick();
})();

/* ===========================
   NEURAL NETWORK BACKGROUND
   =========================== */
(function () {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let w, h, layers = [], pulses = [];

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        buildNetwork();
    }

    function getCSS(prop) {
        return getComputedStyle(document.documentElement).getPropertyValue(prop).trim();
    }

    function buildNetwork() {
        layers = [];
        const layerCount = 5;
        const nodesPerLayer = [4, 6, 8, 6, 3];
        const xSpacing = w / (layerCount + 1);

        for (let l = 0; l < layerCount; l++) {
            const nodes = [];
            const n = nodesPerLayer[l];
            const ySpacing = h / (n + 1);
            for (let i = 0; i < n; i++) {
                nodes.push({
                    x: xSpacing * (l + 1) + (Math.random() - 0.5) * 30,
                    y: ySpacing * (i + 1) + (Math.random() - 0.5) * 20,
                    baseR: 3 + Math.random() * 2,
                    r: 3 + Math.random() * 2,
                    pulse: Math.random() * Math.PI * 2,
                    layer: l
                });
            }
            layers.push(nodes);
        }
    }

    function spawnPulse() {
        if (layers.length < 2 && pulses.length > 20) return;
        const startLayer = Math.floor(Math.random() * (layers.length - 1));
        const startNode = layers[startLayer][Math.floor(Math.random() * layers[startLayer].length)];
        const endNode = layers[startLayer + 1][Math.floor(Math.random() * layers[startLayer + 1].length)];
        pulses.push({
            x: startNode.x, y: startNode.y,
            tx: endNode.x, ty: endNode.y,
            progress: 0,
            speed: 0.008 + Math.random() * 0.012,
        });
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);
        const rgb = getCSS('--particle-rgb');
        const accentRGB = getCSS('--accent2').replace('#', '');
        const ar = parseInt(accentRGB.substring(0, 2), 16);
        const ag = parseInt(accentRGB.substring(2, 4), 16);
        const ab = parseInt(accentRGB.substring(4, 6), 16);

        // Draw connections between adjacent layers
        for (let l = 0; l < layers.length - 1; l++) {
            for (const nodeA of layers[l]) {
                for (const nodeB of layers[l + 1]) {
                    const dist = Math.hypot(nodeA.x - nodeB.x, nodeA.y - nodeB.y);
                    const maxDist = Math.max(w, h) * 0.5;
                    if (dist < maxDist) {
                        ctx.beginPath();
                        ctx.moveTo(nodeA.x, nodeA.y);
                        ctx.lineTo(nodeB.x, nodeB.y);
                        ctx.strokeStyle = `rgba(${rgb}, ${0.04 * (1 - dist / maxDist)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
        }

        // Draw nodes with breathing
        const time = Date.now() * 0.001;
        for (const layer of layers) {
            for (const node of layer) {
                node.r = node.baseR + Math.sin(time + node.pulse) * 1.2;
                const glow = (Math.sin(time + node.pulse) + 1) * 0.5;

                ctx.beginPath();
                ctx.arc(node.x, node.y, node.r + 4, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${0.03 + glow * 0.06})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${0.3 + glow * 0.4})`;
                ctx.fill();
            }
        }

        // Animate pulses traveling along connections
        for (let i = pulses.length - 1; i >= 0; i--) {
            const p = pulses[i];
            p.progress += p.speed;
            if (p.progress >= 1) { pulses.splice(i, 1); continue; }
            const x = p.x + (p.tx - p.x) * p.progress;
            const y = p.y + (p.ty - p.y) * p.progress;
            const alpha = p.progress < 0.3 ? p.progress / 0.3 : p.progress > 0.7 ? (1 - p.progress) / 0.3 : 1;

            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha * 0.9})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha * 0.15})`;
            ctx.fill();
        }

        if (Math.random() < 0.08) spawnPulse();
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    animate();
})();

/* ===========================
   SCROLL REVEAL
   =========================== */
(function () {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ===========================
   NAVBAR SCROLL
   =========================== */
(function () {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));
})();

/* ===========================
   SMOOTH SCROLL NAV
   =========================== */
(function () {
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const t = document.querySelector(link.getAttribute('href'));
            if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
            document.getElementById('navLinks').classList.remove('active');
            document.getElementById('navToggle').classList.remove('active');
        });
    });
})();

/* ===========================
   MOBILE NAV
   =========================== */
(function () {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    toggle.addEventListener('click', () => { toggle.classList.toggle('active'); links.classList.toggle('active'); });
})();

/* ===========================
   ANIMATED COUNTERS
   =========================== */
(function () {
    const counters = document.querySelectorAll('.stat-number');
    let fired = false;
    const obs = new IntersectionObserver((entries) => {
        if (fired) return;
        entries.forEach(e => {
            if (e.isIntersecting) {
                fired = true;
                counters.forEach(el => {
                    const target = +el.dataset.target;
                    const suffix = el.dataset.suffix || '';
                    const dur = 1600, start = performance.now();
                    function step(now) {
                        const p = Math.min((now - start) / dur, 1);
                        const eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = Math.floor(eased * target) + suffix;
                        if (p < 1) requestAnimationFrame(step); else el.textContent = target + suffix;
                    }
                    requestAnimationFrame(step);
                });
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(el => obs.observe(el));
})();

/* ===========================
   JOURNEY EXPAND
   =========================== */
(function () {
    document.querySelectorAll('.epoch-card').forEach(card => {
        const btn = card.querySelector('.expand-btn');
        if (btn) btn.addEventListener('click', (e) => { e.stopPropagation(); card.classList.toggle('open'); });
    });
})();

/* ===========================
   ACCORDION
   =========================== */
(function () {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const wasOpen = item.classList.contains('open');
            document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
        });
    });
})();

/* ===========================
   PROJECT FLIP CARDS + MINI VIZ
   =========================== */
(function () {
    // Flip cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            card.classList.toggle('flipped');
        });
    });

    // Mini data viz on each project card header canvas
    const vizConfigs = [
        { type: 'scatter', colors: ['#7c6aff', '#00e8b0', '#ff6eb4'] },      // Anomaly Detection
        { type: 'bars', colors: ['#7c6aff', '#00e8b0', '#ff6eb4'] },         // ML & Network
        { type: 'embedding', colors: ['#7c6aff', '#00e8b0'] },               // Sentiment
        { type: 'network', colors: ['#7c6aff', '#ff6eb4'] },                 // Graph Anomaly
        { type: 'heatmap', colors: ['#7c6aff', '#00e8b0', '#ff6eb4'] },      // CNN
    ];

    document.querySelectorAll('.project-viz').forEach((canvas, i) => {
        const config = vizConfigs[i] || vizConfigs[0];
        const ctx = canvas.getContext('2d');

        function drawViz() {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
            const W = rect.width, H = rect.height;
            ctx.clearRect(0, 0, W, H);

            // Seed random but deterministic per card
            const seed = i * 1000;
            function srand(s) { return function () { s = Math.sin(s) * 10000; return s - Math.floor(s); }; }
            const rand = srand(seed + 42);

            switch (config.type) {
                case 'scatter': {
                    // Scatter with decision boundary
                    const gradient = ctx.createLinearGradient(0, 0, W, H);
                    gradient.addColorStop(0, config.colors[0] + '10');
                    gradient.addColorStop(1, config.colors[1] + '10');
                    ctx.fillStyle = gradient;
                    ctx.fillRect(0, 0, W, H);

                    // Decision boundary
                    ctx.beginPath();
                    ctx.moveTo(W * 0.1, H * 0.8);
                    ctx.quadraticCurveTo(W * 0.5, H * 0.1, W * 0.9, H * 0.6);
                    ctx.strokeStyle = config.colors[2] + '40';
                    ctx.lineWidth = 1.5;
                    ctx.setLineDash([4, 4]);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    for (let j = 0; j < 35; j++) {
                        const x = rand() * W, y = rand() * H;
                        const cls = y > (0.8 - 0.7 * (x / W)) * H ? 0 : 1;
                        ctx.beginPath();
                        ctx.arc(x, y, 2 + rand() * 1.5, 0, Math.PI * 2);
                        ctx.fillStyle = config.colors[cls] + '70';
                        ctx.fill();
                    }
                    break;
                }
                case 'bars': {
                    const barCount = 8;
                    const barW = W / (barCount * 2);
                    for (let j = 0; j < barCount; j++) {
                        const bh = (0.2 + rand() * 0.7) * H;
                        const x = (W / barCount) * j + barW / 2;
                        const gradient = ctx.createLinearGradient(x, H, x, H - bh);
                        gradient.addColorStop(0, config.colors[j % config.colors.length] + '15');
                        gradient.addColorStop(1, config.colors[j % config.colors.length] + '50');
                        ctx.fillStyle = gradient;
                        ctx.fillRect(x, H - bh, barW, bh);
                    }
                    break;
                }
                case 'embedding': {
                    // t-SNE style clusters
                    const clusters = [
                        { cx: W * 0.3, cy: H * 0.4, r: 25, color: config.colors[0] },
                        { cx: W * 0.7, cy: H * 0.6, r: 20, color: config.colors[1] },
                    ];
                    clusters.forEach(cl => {
                        for (let j = 0; j < 20; j++) {
                            const angle = rand() * Math.PI * 2;
                            const dist = rand() * cl.r;
                            ctx.beginPath();
                            ctx.arc(cl.cx + Math.cos(angle) * dist, cl.cy + Math.sin(angle) * dist, 1.5, 0, Math.PI * 2);
                            ctx.fillStyle = cl.color + '60';
                            ctx.fill();
                        }
                    });
                    break;
                }
                case 'network': {
                    const netNodes = [];
                    for (let j = 0; j < 12; j++) netNodes.push({ x: rand() * W, y: rand() * H });
                    for (let j = 0; j < netNodes.length; j++) {
                        for (let k = j + 1; k < netNodes.length; k++) {
                            if (rand() > 0.45) continue;
                            ctx.beginPath();
                            ctx.moveTo(netNodes[j].x, netNodes[j].y);
                            ctx.lineTo(netNodes[k].x, netNodes[k].y);
                            ctx.strokeStyle = config.colors[0] + '20';
                            ctx.lineWidth = 0.8;
                            ctx.stroke();
                        }
                    }
                    netNodes.forEach(n => {
                        ctx.beginPath();
                        ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2);
                        ctx.fillStyle = config.colors[rand() > 0.5 ? 0 : 1] + '60';
                        ctx.fill();
                    });
                    break;
                }
                case 'heatmap': {
                    const cellSize = 8;
                    for (let x = 0; x < W; x += cellSize) {
                        for (let y = 0; y < H; y += cellSize) {
                            const val = rand();
                            const ci = Math.floor(val * config.colors.length);
                            ctx.fillStyle = config.colors[ci] + (Math.floor(val * 30 + 10)).toString(16);
                            ctx.fillRect(x, y, cellSize - 1, cellSize - 1);
                        }
                    }
                    break;
                }
            }
        }

        const obs = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) { drawViz(); window.addEventListener('resize', drawViz); } });
        }, { threshold: 0.2 });
        obs.observe(canvas);
    });
})();

/* ===========================
   FORCE-DIRECTED SKILLS GRAPH
   =========================== */
(function () {
    const canvas = document.getElementById('skillsGraph');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId, W, H;

    function getCSS(p) { return getComputedStyle(document.documentElement).getPropertyValue(p).trim(); }

    const skillData = [
        { name: 'Python', cat: 'lang', size: 1.3 },
        { name: 'JavaScript', cat: 'lang', size: 0.9 },
        { name: 'Julia', cat: 'lang', size: 0.8 },
        { name: 'PyTorch', cat: 'ml', size: 1.4 },
        { name: 'Scikit-Learn', cat: 'ml', size: 1.1 },
        { name: 'LangChain', cat: 'ml', size: 1.0 },
        { name: 'RAG', cat: 'ml', size: 0.9 },
        { name: 'LangSmith', cat: 'ml', size: 0.8 },
        { name: 'gcastle', cat: 'ml', size: 0.8 },
        { name: 'CDT', cat: 'ml', size: 0.8 },
        { name: 'bnlearn', cat: 'ml', size: 0.8 },
        { name: 'MATLAB', cat: 'stats', size: 1.0 },
        { name: 'SciPy', cat: 'stats', size: 1.0 },
        { name: 'StatsModels', cat: 'stats', size: 0.9 },
        { name: 'PyLucene', cat: 'tools', size: 0.8 },
        { name: 'LaTeX', cat: 'tools', size: 0.9 },
        { name: 'Linux', cat: 'tools', size: 0.9 },
        { name: 'Git', cat: 'tools', size: 0.9 },
    ];

    const catColors = { lang: '#ff6eb4', ml: '#7c6aff', stats: '#00e8b0', tools: '#ffcc00' };

    // Create skill edges (same category = connected)
    const edges = [];
    for (let i = 0; i < skillData.length; i++) {
        for (let j = i + 1; j < skillData.length; j++) {
            if (skillData[i].cat === skillData[j].cat) edges.push([i, j]);
        }
    }

    // Measure text to compute node radii
    ctx.font = '10px JetBrains Mono, monospace';
    const nodes = skillData.map((s, i) => {
        const textW = ctx.measureText(s.name).width;
        const r = Math.max(textW / 2 + 10, 18);
        return { ...s, x: 0, y: 0, vx: 0, vy: 0, r };
    });

    let activeFilter = 'all';
    let hoveredIdx = -1;

    function initPositions() {
        const rect = canvas.getBoundingClientRect();
        W = rect.width; H = rect.height;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = W * dpr; canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        nodes.forEach(n => {
            n.x = W / 2 + (Math.random() - 0.5) * W * 0.6;
            n.y = H / 2 + (Math.random() - 0.5) * H * 0.6;
        });
    }

    function simulate() {
        const centerX = W / 2, centerY = H / 2;

        nodes.forEach((n, i) => {
            // Gravity toward center
            n.vx += (centerX - n.x) * 0.0008;
            n.vy += (centerY - n.y) * 0.0008;

            // Repulsion from all other nodes
            nodes.forEach((m, j) => {
                if (i === j) return;
                const dx = n.x - m.x, dy = n.y - m.y;
                const d = Math.max(Math.hypot(dx, dy), 1);
                const force = 400 / (d * d);
                n.vx += (dx / d) * force;
                n.vy += (dy / d) * force;
            });
        });

        // Edge attraction
        edges.forEach(([i, j]) => {
            const dx = nodes[j].x - nodes[i].x, dy = nodes[j].y - nodes[i].y;
            const d = Math.hypot(dx, dy);
            const force = (d - 80) * 0.003;
            const fx = (dx / d) * force, fy = (dy / d) * force;
            nodes[i].vx += fx; nodes[i].vy += fy;
            nodes[j].vx -= fx; nodes[j].vy -= fy;
        });

        // Damping + update
        nodes.forEach(n => {
            n.vx *= 0.85; n.vy *= 0.85;
            n.x += n.vx; n.y += n.vy;
            n.x = Math.max(n.r + 5, Math.min(W - n.r - 5, n.x));
            n.y = Math.max(n.r + 5, Math.min(H - n.r - 5, n.y));
        });
    }

    function drawGraph() {
        ctx.clearRect(0, 0, W, H);

        // Draw edges
        edges.forEach(([i, j]) => {
            const a = nodes[i], b = nodes[j];
            const visible = activeFilter === 'all' || (a.cat === activeFilter && b.cat === activeFilter);
            if (!visible) return;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${getCSS('--particle-rgb')}, 0.08)`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
        });

        // Draw nodes
        nodes.forEach((n, i) => {
            const visible = activeFilter === 'all' || n.cat === activeFilter;
            const alpha = visible ? 1 : 0.1;
            const color = catColors[n.cat];
            const hr = parseInt(color.slice(1, 3), 16);
            const hg = parseInt(color.slice(3, 5), 16);
            const hb = parseInt(color.slice(5, 7), 16);
            const isHovered = i === hoveredIdx;

            // Glow
            if (isHovered && visible) {
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r + 8, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${hr}, ${hg}, ${hb}, 0.15)`;
                ctx.fill();
            }

            // Circle
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${hr}, ${hg}, ${hb}, ${(isHovered ? 0.25 : 0.12) * alpha})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(${hr}, ${hg}, ${hb}, ${(isHovered ? 0.8 : 0.4) * alpha})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Label
            const fontSize = isHovered ? 11 : 10;
            ctx.font = `${fontSize}px JetBrains Mono, monospace`;
            ctx.fillStyle = getCSS('--text') + (visible ? '' : '20');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            if (visible) ctx.fillText(n.name, n.x, n.y);
        });

        simulate();
        animId = requestAnimationFrame(drawGraph);
    }

    // Drag + Hover + Tooltip for skills
    let dragIdx = -1;
    const proficiency = {
        'Python': 'Expert', 'JavaScript': 'Proficient', 'Julia': 'Intermediate',
        'PyTorch': 'Expert', 'Scikit-Learn': 'Expert', 'LangChain': 'Expert',
        'RAG': 'Expert', 'LangSmith': 'Proficient', 'gcastle': 'Proficient',
        'CDT': 'Proficient', 'bnlearn': 'Proficient',
        'MATLAB': 'Proficient', 'SciPy': 'Expert', 'StatsModels': 'Expert',
        'PyLucene': 'Intermediate', 'LaTeX': 'Expert', 'Linux': 'Proficient', 'Git': 'Proficient',
    };
    const tooltip = document.getElementById('skillTooltip');

    canvas.addEventListener('mousedown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        nodes.forEach((n, i) => {
            if (Math.hypot(mx - n.x, my - n.y) < n.r) dragIdx = i;
        });
    });

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        if (dragIdx >= 0) {
            nodes[dragIdx].x = mx;
            nodes[dragIdx].y = my;
            nodes[dragIdx].vx = 0;
            nodes[dragIdx].vy = 0;
        }
        hoveredIdx = -1;
        nodes.forEach((n, i) => {
            const visible = activeFilter === 'all' || n.cat === activeFilter;
            if (visible && Math.hypot(mx - n.x, my - n.y) < n.r) hoveredIdx = i;
        });
        canvas.style.cursor = dragIdx >= 0 ? 'grabbing' : hoveredIdx >= 0 ? 'grab' : 'default';

        // Tooltip
        if (hoveredIdx >= 0 && tooltip) {
            const n = nodes[hoveredIdx];
            const level = proficiency[n.name] || 'Proficient';
            tooltip.textContent = `${n.name} · ${level}`;
            tooltip.style.left = (e.clientX + 14) + 'px';
            tooltip.style.top = (e.clientY - 10) + 'px';
            tooltip.classList.add('visible');
        } else if (tooltip) {
            tooltip.classList.remove('visible');
        }
    });

    canvas.addEventListener('mouseup', () => { dragIdx = -1; });
    canvas.addEventListener('mouseleave', () => {
        dragIdx = -1;
        hoveredIdx = -1;
        if (tooltip) tooltip.classList.remove('visible');
    });

    // Filter buttons
    document.querySelectorAll('.skill-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.skill-cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.category;
        });
    });

    // Start on visibility
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting && !animId) {
                initPositions();
                drawGraph();
                window.addEventListener('resize', () => { initPositions(); });
                const mo = new MutationObserver(() => { }); // colors update through getCSS in draw loop
                mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
            }
        });
    }, { threshold: 0.2 });
    obs.observe(canvas);
})();

/* ===========================
   COURSEWORK TOGGLES
   =========================== */
(function () {
    document.querySelectorAll('.course-toggle').forEach(btn => {
        btn.addEventListener('click', () => { btn.parentElement.classList.toggle('open'); });
    });
})();

/* ===========================
   SCROLL PROGRESS BAR
   =========================== */
(function () {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
        bar.style.width = pct + '%';
    }, { passive: true });
})();

/* ===========================
   BACK TO TOP
   =========================== */
(function () {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > window.innerHeight);
    }, { passive: true });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

/* ===========================
   3D TILT ON PROJECT CARDS
   =========================== */
(function () {
    document.querySelectorAll('.project-card').forEach(card => {
        const inner = card.querySelector('.project-card-inner');
        if (!inner) return;
        card.addEventListener('mousemove', (e) => {
            if (card.classList.contains('flipped')) return;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            inner.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            // Always clear inline transform so CSS classes take over
            inner.style.transform = '';
        });
        // On click/flip, clear inline tilt so CSS .flipped transform works
        card.addEventListener('click', () => {
            inner.style.transform = '';
        });
    });
})();

/* ===========================
   MAGNETIC CONTACT TILES
   =========================== */
(function () {
    document.querySelectorAll('.contact-tile').forEach(tile => {
        tile.addEventListener('mousemove', (e) => {
            const rect = tile.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            tile.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        tile.addEventListener('mouseleave', () => {
            tile.style.transform = '';
        });
    });
})();

/* ===========================
   KONAMI CODE EASTER EGG
   =========================== */
(function () {
    const modal = document.getElementById('easterEgg');
    const closeBtn = document.getElementById('easterClose');
    if (!modal) return;
    const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    let pos = 0;
    document.addEventListener('keydown', (e) => {
        if (e.keyCode === konami[pos]) {
            pos++;
            if (pos === konami.length) {
                modal.classList.add('visible');
                pos = 0;
            }
        } else {
            pos = 0;
        }
    });
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('visible'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('visible');
    });
})();
