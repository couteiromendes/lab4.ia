import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

function generateHTMLFromResponse(prompt: string, description: string): string {
  // Detectar o tipo de app a partir do prompt
  const lowerPrompt = prompt.toLowerCase();
  
  if (lowerPrompt.includes("todo") || lowerPrompt.includes("task") || lowerPrompt.includes("kanban")) {
    return generateTodoApp();
  } else if (lowerPrompt.includes("blog") || lowerPrompt.includes("post")) {
    return generateBlogApp();
  } else if (lowerPrompt.includes("dashboard") || lowerPrompt.includes("analytic") || lowerPrompt.includes("chart")) {
    return generateDashboardApp();
  } else if (lowerPrompt.includes("portfolio") || lowerPrompt.includes("personal")) {
    return generatePortfolioApp();
  } else if (lowerPrompt.includes("ecommerce") || lowerPrompt.includes("shop") || lowerPrompt.includes("store")) {
    return generateEcommerceApp();
  } else {
    return generateGenericApp(prompt, description);
  }
}

function generateTodoApp(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gerenciador de Tarefas</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
    }
    header {
      text-align: center;
      color: white;
      margin-bottom: 40px;
    }
    h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
    }
    .input-section {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
    }
    input {
      flex: 1;
      padding: 15px;
      border: none;
      border-radius: 8px;
      font-size: 1em;
      background: white;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    button {
      padding: 15px 30px;
      background: white;
      border: none;
      border-radius: 8px;
      font-weight: bold;
      color: #667eea;
      cursor: pointer;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.15);
    }
    .task-list {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }
    .task-item {
      padding: 20px;
      border-bottom: 1px solid #eee;
      display: flex;
      align-items: center;
      gap: 15px;
      transition: background 0.3s;
    }
    .task-item:hover {
      background: #f8f9fa;
    }
    .task-item.completed {
      opacity: 0.6;
    }
    .task-item.completed span {
      text-decoration: line-through;
      color: #999;
    }
    .task-item input[type="checkbox"] {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
    .task-text {
      flex: 1;
      font-size: 1.1em;
    }
    .delete-btn {
      background: #ff6b6b;
      color: white;
      border: none;
      padding: 8px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9em;
    }
    .delete-btn:hover {
      background: #ff5252;
    }
    .empty-state {
      padding: 40px 20px;
      text-align: center;
      color: #999;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>📋 Midas Tarefas</h1>
      <p>Organize suas tarefas e melhore sua produtividade</p>
    </header>
    
    <div class="input-section">
      <input type="text" id="taskInput" placeholder="Adicione uma nova tarefa...">
      <button onclick="addTask()">Adicionar</button>
    </div>
    
    <div class="task-list" id="taskList">
      <div class="empty-state">Nenhuma tarefa ainda. Adicione uma para começar!</div>
    </div>
  </div>

  <script>
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    function renderTasks() {
      const taskList = document.getElementById('taskList');
      
      if (tasks.length === 0) {
        taskList.innerHTML = '<div class="empty-state">Nenhuma tarefa ainda. Adicione uma para começar!</div>';
        return;
      }
      
      taskList.innerHTML = tasks.map((task, index) => \`
        <div class="task-item \${task.completed ? 'completed' : ''}">
          <input type="checkbox" \${task.completed ? 'checked' : ''} onchange="toggleTask(\${index})">
          <span class="task-text">\${task.text}</span>
          <button class="delete-btn" onclick="deleteTask(\${index})">Deletar</button>
        </div>
      \`).join('');
    }
    
    function addTask() {
      const input = document.getElementById('taskInput');
      if (input.value.trim()) {
        tasks.push({ text: input.value, completed: false });
        localStorage.setItem('tasks', JSON.stringify(tasks));
        input.value = '';
        renderTasks();
      }
    }
    
    function toggleTask(index) {
      tasks[index].completed = !tasks[index].completed;
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    }
    
    function deleteTask(index) {
      tasks.splice(index, 1);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    }
    
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addTask();
    });
    
    renderTasks();
  </script>
</body>
</html>`;
}

function generateBlogApp(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog Platform</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Georgia', serif;
      background: #f5f5f0;
      color: #333;
    }
    header {
      background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
      color: white;
      padding: 40px 20px;
      text-align: center;
    }
    h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
    }
    .container {
      max-width: 1000px;
      margin: 40px auto;
      padding: 0 20px;
    }
    .blog-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 30px;
      margin-bottom: 40px;
    }
    .blog-card {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      cursor: pointer;
    }
    .blog-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.15);
    }
    .card-content {
      padding: 25px;
    }
    .card-title {
      font-size: 1.5em;
      margin-bottom: 10px;
      color: #2c3e50;
    }
    .card-date {
      color: #999;
      font-size: 0.9em;
      margin-bottom: 15px;
    }
    .card-excerpt {
      color: #666;
      line-height: 1.6;
    }
    .new-post {
      margin-bottom: 40px;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .new-post h2 {
      margin-bottom: 20px;
      color: #2c3e50;
    }
    textarea, input {
      width: 100%;
      padding: 12px;
      margin-bottom: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: inherit;
    }
    button {
      background: #3498db;
      color: white;
      padding: 12px 30px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1em;
      transition: background 0.3s;
    }
    button:hover {
      background: #2980b9;
    }
  </style>
</head>
<body>
  <header>
    <h1>📝 Meu Blog</h1>
    <p>Compartilhando ideias e conhecimento</p>
  </header>
  
  <div class="container">
    <div class="new-post">
      <h2>Escrever Novo Post</h2>
      <input type="text" id="postTitle" placeholder="Título do post...">
      <textarea id="postContent" placeholder="Conteúdo do post..." rows="6"></textarea>
      <button onclick="addPost()">Publicar</button>
    </div>
    
    <div class="blog-grid" id="blogGrid">
      <div class="blog-card">
        <div class="card-content">
          <div class="card-title">Bem-vindo ao Blog</div>
          <div class="card-date">Hoje</div>
          <div class="card-excerpt">Comece a escrever seus posts clicando em "Escrever Novo Post".</div>
        </div>
      </div>
    </div>
  </div>

  <script>
    let posts = JSON.parse(localStorage.getItem('posts')) || [];
    
    function renderPosts() {
      const grid = document.getElementById('blogGrid');
      if (posts.length === 0) {
        grid.innerHTML = \`
          <div class="blog-card">
            <div class="card-content">
              <div class="card-title">Bem-vindo ao Blog</div>
              <div class="card-date">Hoje</div>
              <div class="card-excerpt">Comece a escrever seus posts clicando em "Escrever Novo Post".</div>
            </div>
          </div>
        \`;
      } else {
        grid.innerHTML = posts.map(post => \`
          <div class="blog-card">
            <div class="card-content">
              <div class="card-title">\${post.title}</div>
              <div class="card-date">\${new Date(post.date).toLocaleDateString('pt-BR')}</div>
              <div class="card-excerpt">\${post.content.substring(0, 100)}...</div>
            </div>
          </div>
        \`).join('');
      }
    }
    
    function addPost() {
      const title = document.getElementById('postTitle').value;
      const content = document.getElementById('postContent').value;
      
      if (title.trim() && content.trim()) {
        posts.unshift({ title, content, date: new Date().toISOString() });
        localStorage.setItem('posts', JSON.stringify(posts));
        document.getElementById('postTitle').value = '';
        document.getElementById('postContent').value = '';
        renderPosts();
      }
    }
    
    renderPosts();
  </script>
</body>
</html>`;
}

function generateDashboardApp(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Analytics Dashboard</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #1a1a2e;
      color: white;
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
      background: #16213e;
      padding: 20px;
      border-radius: 8px;
    }
    h1 {
      font-size: 2em;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }
    .stat-card {
      background: #16213e;
      padding: 25px;
      border-radius: 8px;
      border-left: 4px solid #0f3460;
    }
    .stat-label {
      color: #aaa;
      font-size: 0.9em;
      margin-bottom: 10px;
    }
    .stat-value {
      font-size: 2em;
      font-weight: bold;
      color: #00d4ff;
    }
    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 30px;
    }
    .chart-container {
      background: #16213e;
      padding: 25px;
      border-radius: 8px;
      position: relative;
      height: 400px;
    }
    .chart-title {
      margin-bottom: 20px;
      font-size: 1.2em;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>📊 Dashboard de Análise</h1>
    <div style="color: #aaa;">Dados em Tempo Real</div>
  </div>
  
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-label">Visitantes Today</div>
      <div class="stat-value">2,450</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Taxa de Conversão</div>
      <div class="stat-value">3.24%</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Revenue</div>
      <div class="stat-value">$12,450</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Engagement</div>
      <div class="stat-value">87%</div>
    </div>
  </div>
  
  <div class="charts-grid">
    <div class="chart-container">
      <div class="chart-title">Visitantes por Dia</div>
      <canvas id="visitorsChart"></canvas>
    </div>
    <div class="chart-container">
      <div class="chart-title">Distribuição por Região</div>
      <canvas id="regionChart"></canvas>
    </div>
  </div>

  <script>
    // Visitantes Chart
    const ctx1 = document.getElementById('visitorsChart').getContext('2d');
    new Chart(ctx1, {
      type: 'line',
      data: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'],
        datasets: [{
          label: 'Visitantes',
          data: [1200, 1900, 1600, 2100, 2200, 2400, 2100],
          borderColor: '#00d4ff',
          backgroundColor: 'rgba(0, 212, 255, 0.1)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#00d4ff',
          pointBorderColor: '#00d4ff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: '#2a2a3e' }, ticks: { color: '#aaa' } },
          x: { grid: { display: false }, ticks: { color: '#aaa' } }
        }
      }
    });
    
    // Region Chart
    const ctx2 = document.getElementById('regionChart').getContext('2d');
    new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Outros'],
        datasets: [{
          data: [35, 25, 20, 20],
          backgroundColor: ['#00d4ff', '#0f3460', '#e94560', '#a8dadc']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#aaa' } } }
      }
    });
  </script>
</body>
</html>`;
}

function generatePortfolioApp(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portfólio Pessoal</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Poppins', sans-serif; background: #0a0a0a; color: white; }
    nav {
      display: flex;
      justify-content: center;
      gap: 30px;
      padding: 30px;
      background: rgba(255,255,255,0.05);
      position: sticky;
      top: 0;
      backdrop-filter: blur(10px);
    }
    nav a {
      color: white;
      text-decoration: none;
      transition: color 0.3s;
    }
    nav a:hover { color: #00d4ff; }
    header {
      text-align: center;
      padding: 100px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    h1 { font-size: 3em; margin-bottom: 10px; }
    .subtitle { font-size: 1.2em; opacity: 0.9; }
    .container { max-width: 1000px; margin: 0 auto; padding: 80px 20px; }
    h2 { font-size: 2em; margin-bottom: 40px; }
    .project-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      margin-bottom: 80px;
    }
    .project-card {
      background: rgba(255,255,255,0.05);
      padding: 30px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.1);
      transition: transform 0.3s;
    }
    .project-card:hover {
      transform: translateY(-10px);
      border-color: #00d4ff;
    }
    .project-title { font-size: 1.3em; margin-bottom: 10px; color: #00d4ff; }
    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .skill-tag {
      background: rgba(0,212,255,0.2);
      padding: 8px 15px;
      border-radius: 20px;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <nav>
    <a href="#sobre">Sobre</a>
    <a href="#projetos">Projetos</a>
    <a href="#skills">Skills</a>
    <a href="#contato">Contato</a>
  </nav>

  <header id="sobre">
    <h1>👋 Olá!</h1>
    <p class="subtitle">Sou um desenvolvedor apaixonado por criar experiências incríveis</p>
  </header>

  <div class="container">
    <h2 id="projetos">Meus Projetos</h2>
    <div class="project-grid">
      <div class="project-card">
        <div class="project-title">Projeto 1</div>
        <p>Uma aplicação web incrível desenvolvida com as tecnologias mais modernas.</p>
      </div>
      <div class="project-card">
        <div class="project-title">Projeto 2</div>
        <p>Plataforma de análise de dados com dashboard interativo em tempo real.</p>
      </div>
      <div class="project-card">
        <div class="project-title">Projeto 3</div>
        <p>App mobile com sincronização cloud e interface intuitiva.</p>
      </div>
    </div>

    <h2 id="skills">Minhas Skills</h2>
    <div class="skills">
      <div class="skill-tag">React</div>
      <div class="skill-tag">JavaScript</div>
      <div class="skill-tag">TypeScript</div>
      <div class="skill-tag">Node.js</div>
      <div class="skill-tag">SQL</div>
      <div class="skill-tag">CSS</div>
      <div class="skill-tag">UI/UX</div>
      <div class="skill-tag">Git</div>
    </div>
  </div>
</body>
</html>`;
}

function generateEcommerceApp(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Loja Online</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f5f5f5; }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 40px;
      background: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
    }
    h1 { color: #333; }
    .cart-icon { cursor: pointer; font-size: 1.5em; }
    .container { max-width: 1200px; margin: 40px auto; padding: 0 20px; }
    h2 { color: #333; margin-bottom: 30px; }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 30px;
    }
    .product-card {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }
    .product-card:hover { transform: translateY(-5px); }
    .product-image {
      width: 100%;
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3em;
    }
    .product-info { padding: 20px; }
    .product-name { font-weight: bold; margin-bottom: 10px; color: #333; }
    .product-price { font-size: 1.3em; color: #667eea; margin-bottom: 15px; }
    .product-desc { color: #666; font-size: 0.9em; margin-bottom: 15px; }
    button {
      width: 100%;
      padding: 12px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }
    button:hover { background: #764ba2; }
  </style>
</head>
<body>
  <header>
    <h1>🛍️ Loja Online</h1>
    <div class="cart-icon">🛒 <span id="cartCount">0</span></div>
  </header>

  <div class="container">
    <h2>Produtos em Destaque</h2>
    <div class="products-grid" id="productsGrid"></div>
  </div>

  <script>
    const products = [
      { id: 1, name: 'Produto Premium', price: 'R\$ 99,90', emoji: '⌚' },
      { id: 2, name: 'Headphones', price: 'R\$ 249,90', emoji: '🎧' },
      { id: 3, name: 'Camera Pro', price: 'R\$ 1.299,90', emoji: '📷' },
      { id: 4, name: 'Tablet', price: 'R\$ 799,90', emoji: '📱' },
      { id: 5, name: 'Smartwatch', price: 'R\$ 599,90', emoji: '⌚' },
      { id: 6, name: 'Monitor 4K', price: 'R\$ 1.899,90', emoji: '🖥️' }
    ];
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    function renderProducts() {
      const grid = document.getElementById('productsGrid');
      grid.innerHTML = products.map(p => \`
        <div class="product-card">
          <div class="product-image">\${p.emoji}</div>
          <div class="product-info">
            <div class="product-name">\${p.name}</div>
            <div class="product-price">\${p.price}</div>
            <div class="product-desc">Produto de alta qualidade</div>
            <button onclick="addToCart(\${p.id})">Adicionar ao Carrinho</button>
          </div>
        </div>
      \`).join('');
    }
    
    function addToCart(productId) {
      const product = products.find(p => p.id === productId);
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
      document.getElementById('cartCount').textContent = cart.length;
    }
    
    document.getElementById('cartCount').textContent = cart.length;
    renderProducts();
  </script>
</body>
</html>`;
}

function generateGenericApp(prompt: string, description: string): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>App Gerado</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
      color: #333;
    }
    .container {
      max-width: 1000px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    }
    h1 {
      color: #667eea;
      margin-bottom: 20px;
      font-size: 2em;
    }
    .description {
      color: #666;
      line-height: 1.8;
      margin-bottom: 30px;
    }
    .feature-list {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin: 30px 0;
    }
    .feature-list h3 {
      color: #667eea;
      margin-bottom: 15px;
    }
    .feature-list li {
      margin: 8px 0;
      margin-left: 20px;
      color: #555;
    }
    button {
      background: #667eea;
      color: white;
      padding: 12px 30px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1em;
      transition: background 0.3s;
      margin-top: 20px;
    }
    button:hover {
      background: #764ba2;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>✨ Seu App Personalizado</h1>
    <p class="description">${description || 'Seu app foi gerado com sucesso! Este é um template genérico que pode ser personalizado conforme sua necessidade.'}</p>
    
    <div class="feature-list">
      <h3>Recursos</h3>
      <ul>
        <li>Interface moderna e responsiva</li>
        <li>Design adaptado para todos os dispositivos</li>
        <li>Funcionalidades básicas implementadas</li>
        <li>Código limpo e bem estruturado</li>
      </ul>
    </div>

    <p style="color: #999; margin-top: 30px; font-size: 0.9em;">
      <strong>Solicitação Original:</strong> ${prompt}
    </p>
    
    <button onclick="alert('Funcionalidade personalizada aqui!')">Explorar</button>
  </div>
</body>
</html>`;
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  const openai = new OpenAI({
    apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
    baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  });

  app.post(api.apps.generate.path, async (req, res) => {
    try {
      const { prompt } = api.apps.generate.input.parse(req.body);

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { 
            role: "system", 
            content: "You are an expert full stack developer. Describe what the user wants to build. Be concise and highlight the key features that should be included. Format as a brief, clear description of the app."
          },
          { role: "user", content: prompt }
        ],
        max_completion_tokens: 500,
      });

      const description = response.choices[0].message.content || "";
      const htmlContent = generateHTMLFromResponse(prompt, description);
      
      const generatedApp = await storage.createApp({ 
        prompt, 
        response: description,
        htmlContent 
      });

      res.status(201).json(generatedApp);
    } catch (err) {
      console.error("Generation error:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input" });
      }
      res.status(500).json({ message: "Failed to generate app" });
    }
  });

  app.get(api.apps.list.path, async (req, res) => {
    const list = await storage.getApps();
    res.json(list);
  });

  app.get(api.apps.get.path, async (req, res) => {
    const item = await storage.getApp(Number(req.params.id));
    if (!item) return res.status(404).json({ message: "App not found" });
    res.json(item);
  });

  app.get("/api/apps/:id/preview", async (req, res) => {
    const item = await storage.getApp(Number(req.params.id));
    if (!item || !item.htmlContent) {
      return res.status(404).send("App not found");
    }
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(item.htmlContent);
  });

  return httpServer;
}
