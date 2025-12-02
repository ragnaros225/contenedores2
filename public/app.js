// Plantillas HTML predefinidas
const templates = {
    cafeteria: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Café Artesanal - El Mejor Café de la Ciudad</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #2c1810; }
        
        .hero { 
            min-height: 100vh; 
            background: linear-gradient(135deg, #8B4513 0%, #D2691E 100%);
            display: flex; 
            align-items: center; 
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
        }
        
        .hero h1 { 
            font-family: 'Playfair Display', serif; 
            font-size: clamp(3rem, 8vw, 6rem); 
            font-weight: 900;
            margin-bottom: 1rem;
            text-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        
        .hero p { 
            font-size: clamp(1.25rem, 3vw, 2rem); 
            margin-bottom: 2rem;
            opacity: 0.95;
        }
        
        .btn {
            display: inline-block;
            padding: 1.25rem 3rem;
            background: white;
            color: #8B4513;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 600;
            font-size: 1.125rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }
        
        .features {
            padding: 6rem 2rem;
            background: #FFF8DC;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        h2 {
            font-family: 'Playfair Display', serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            text-align: center;
            margin-bottom: 4rem;
            color: #8B4513;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 3rem;
        }
        
        .card {
            background: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            text-align: center;
            transition: transform 0.3s ease;
        }
        
        .card:hover {
            transform: translateY(-10px);
        }
        
        .card-icon {
            font-size: 4rem;
            margin-bottom: 1.5rem;
        }
        
        .card h3 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
            color: #8B4513;
        }
        
        .card p {
            color: #666;
            line-height: 1.8;
        }
        
        .cta {
            padding: 6rem 2rem;
            background: linear-gradient(135deg, #8B4513 0%, #D2691E 100%);
            text-align: center;
            color: white;
        }
        
        .cta h2 {
            color: white;
            margin-bottom: 1.5rem;
        }
        
        .cta p {
            font-size: 1.25rem;
            margin-bottom: 2.5rem;
            opacity: 0.95;
        }
        
        footer {
            background: #2c1810;
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <section class="hero">
        <div>
            <h1>☕ Café Artesanal</h1>
            <p>El mejor café de la ciudad, hecho con pasión</p>
            <a href="#menu" class="btn">Ver Nuestro Menú</a>
        </div>
    </section>
    
    <section class="features">
        <div class="container">
            <h2>¿Por qué elegirnos?</h2>
            <div class="grid">
                <div class="card">
                    <div class="card-icon">🌱</div>
                    <h3>100% Orgánico</h3>
                    <p>Granos seleccionados de las mejores fincas sostenibles del mundo</p>
                </div>
                <div class="card">
                    <div class="card-icon">👨‍🍳</div>
                    <h3>Baristas Expertos</h3>
                    <p>Nuestro equipo está certificado y apasionado por el café perfecto</p>
                </div>
                <div class="card">
                    <div class="card-icon">🏆</div>
                    <h3>Premiados</h3>
                    <p>Reconocidos como el mejor café artesanal de la región</p>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta">
        <div class="container">
            <h2>Visítanos Hoy</h2>
            <p>Abierto de Lunes a Domingo, 7:00 AM - 9:00 PM</p>
            <a href="#contacto" class="btn">Cómo Llegar</a>
        </div>
    </section>
    
    <footer>
        <p>&copy; 2025 Café Artesanal. Todos los derechos reservados.</p>
    </footer>
</body>
</html>`,

    gimnasio: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fitness Pro - Transforma Tu Cuerpo</title>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #1a1a1a; }
        
        .hero { 
            min-height: 100vh; 
            background: linear-gradient(135deg, #FF4500 0%, #FF6347 100%);
            display: flex; 
            align-items: center; 
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
            position: relative;
            overflow: hidden;
        }
        
        .hero::before {
            content: '';
            position: absolute;
            inset: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" font-size="50">💪</text></svg>') repeat;
            opacity: 0.05;
        }
        
        .hero-content {
            position: relative;
            z-index: 1;
        }
        
        .hero h1 { 
            font-family: 'Montserrat', sans-serif; 
            font-size: clamp(3rem, 8vw, 6rem); 
            font-weight: 900;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: -2px;
        }
        
        .hero p { 
            font-size: clamp(1.25rem, 3vw, 2rem); 
            margin-bottom: 2.5rem;
            font-weight: 600;
        }
        
        .btn {
            display: inline-block;
            padding: 1.5rem 3.5rem;
            background: white;
            color: #FF4500;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 700;
            font-size: 1.25rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            text-transform: uppercase;
        }
        
        .btn:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 20px 50px rgba(0,0,0,0.4);
        }
        
        .programs {
            padding: 6rem 2rem;
            background: #0a0a0a;
            color: white;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        h2 {
            font-family: 'Montserrat', sans-serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            text-align: center;
            margin-bottom: 4rem;
            text-transform: uppercase;
            letter-spacing: -1px;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2.5rem;
        }
        
        .program-card {
            background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
            padding: 3rem;
            border-radius: 20px;
            border: 2px solid #FF4500;
            transition: all 0.3s ease;
        }
        
        .program-card:hover {
            transform: translateY(-10px);
            border-color: #FF6347;
            box-shadow: 0 20px 40px rgba(255, 69, 0, 0.3);
        }
        
        .program-card h3 {
            font-size: 2rem;
            margin-bottom: 1rem;
            color: #FF6347;
            font-weight: 900;
        }
        
        .program-card p {
            color: #ccc;
            line-height: 1.8;
            margin-bottom: 1.5rem;
        }
        
        .program-card ul {
            list-style: none;
            padding: 0;
        }
        
        .program-card li {
            padding: 0.5rem 0;
            color: #aaa;
        }
        
        .program-card li::before {
            content: '✓ ';
            color: #FF6347;
            font-weight: bold;
            margin-right: 0.5rem;
        }
        
        .cta {
            padding: 6rem 2rem;
            background: linear-gradient(135deg, #FF4500 0%, #FF6347 100%);
            text-align: center;
            color: white;
        }
        
        footer {
            background: #000;
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <section class="hero">
        <div class="hero-content">
            <h1>💪 FITNESS PRO</h1>
            <p>Transforma Tu Cuerpo, Transforma Tu Vida</p>
            <a href="#programas" class="btn">Empieza Hoy</a>
        </div>
    </section>
    
    <section class="programs">
        <div class="container">
            <h2>Nuestros Programas</h2>
            <div class="grid">
                <div class="program-card">
                    <h3>Fuerza</h3>
                    <p>Desarrolla músculo y potencia con nuestro programa de entrenamiento de fuerza</p>
                    <ul>
                        <li>Rutinas personalizadas</li>
                        <li>Equipamiento profesional</li>
                        <li>Entrenadores certificados</li>
                    </ul>
                </div>
                <div class="program-card">
                    <h3>Cardio</h3>
                    <p>Mejora tu resistencia y quema calorías con entrenamientos de alta intensidad</p>
                    <ul>
                        <li>Clases grupales</li>
                        <li>HIIT y spinning</li>
                        <li>Monitoreo de progreso</li>
                    </ul>
                </div>
                <div class="program-card">
                    <h3>Nutrición</h3>
                    <p>Planes alimenticios diseñados para complementar tu entrenamiento</p>
                    <ul>
                        <li>Asesoría nutricional</li>
                        <li>Planes personalizados</li>
                        <li>Seguimiento continuo</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta">
        <div class="container">
            <h2>¿Listo Para El Cambio?</h2>
            <p>Primera clase GRATIS - Sin compromiso</p>
            <a href="#registro" class="btn">Regístrate Ahora</a>
        </div>
    </section>
    
    <footer>
        <p>&copy; 2025 Fitness Pro. Todos los derechos reservados.</p>
    </footer>
</body>
</html>`,

    startup: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechFlow - Innovación y Tecnología</title>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700;900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #1a1a2e; background: #0f0f1e; }
        
        .hero { 
            min-height: 100vh; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex; 
            align-items: center; 
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
            position: relative;
            overflow: hidden;
        }
        
        .hero::before {
            content: '';
            position: absolute;
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
            border-radius: 50%;
            top: -250px;
            right: -250px;
            animation: float 20s infinite ease-in-out;
        }
        
        @keyframes float {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(-50px, 50px); }
        }
        
        .hero h1 { 
            font-family: 'Space Grotesk', sans-serif; 
            font-size: clamp(3rem, 8vw, 6rem); 
            font-weight: 900;
            margin-bottom: 1.5rem;
            position: relative;
            z-index: 1;
        }
        
        .hero p { 
            font-size: clamp(1.25rem, 3vw, 1.75rem); 
            margin-bottom: 3rem;
            opacity: 0.95;
            max-width: 700px;
            margin-left: auto;
            margin-right: auto;
            position: relative;
            z-index: 1;
        }
        
        .btn {
            display: inline-block;
            padding: 1.25rem 3rem;
            background: white;
            color: #667eea;
            text-decoration: none;
            border-radius: 12px;
            font-weight: 600;
            font-size: 1.125rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            position: relative;
            z-index: 1;
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }
        
        .features {
            padding: 6rem 2rem;
            background: #0f0f1e;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        h2 {
            font-family: 'Space Grotesk', sans-serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            text-align: center;
            margin-bottom: 4rem;
            color: white;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2.5rem;
        }
        
        .feature-card {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            padding: 3rem;
            border-radius: 20px;
            border: 1px solid rgba(102, 126, 234, 0.2);
            transition: all 0.3s ease;
        }
        
        .feature-card:hover {
            transform: translateY(-10px);
            border-color: rgba(102, 126, 234, 0.5);
            box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2);
        }
        
        .feature-icon {
            font-size: 3rem;
            margin-bottom: 1.5rem;
        }
        
        .feature-card h3 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
            color: #667eea;
            font-weight: 700;
        }
        
        .feature-card p {
            color: #aaa;
            line-height: 1.8;
        }
        
        .cta {
            padding: 6rem 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            text-align: center;
            color: white;
        }
        
        footer {
            background: #000;
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <section class="hero">
        <div>
            <h1>🚀 TechFlow</h1>
            <p>Transformamos ideas en soluciones tecnológicas innovadoras que impulsan el futuro</p>
            <a href="#servicios" class="btn">Descubre Más</a>
        </div>
    </section>
    
    <section class="features">
        <div class="container">
            <h2>Nuestros Servicios</h2>
            <div class="grid">
                <div class="feature-card">
                    <div class="feature-icon">💻</div>
                    <h3>Desarrollo Web</h3>
                    <p>Aplicaciones web modernas y escalables con las últimas tecnologías</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📱</div>
                    <h3>Apps Móviles</h3>
                    <p>Experiencias móviles nativas e híbridas para iOS y Android</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">☁️</div>
                    <h3>Cloud Solutions</h3>
                    <p>Infraestructura en la nube segura y optimizada para tu negocio</p>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta">
        <div class="container">
            <h2>Construyamos Juntos El Futuro</h2>
            <p>Agenda una consulta gratuita con nuestro equipo</p>
            <a href="#contacto" class="btn">Contactar Ahora</a>
        </div>
    </section>
    
    <footer>
        <p>&copy; 2025 TechFlow. Todos los derechos reservados.</p>
    </footer>
</body>
</html>`,

    restaurante: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bella Italia - Auténtica Cocina Italiana</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Lato', sans-serif; line-height: 1.6; color: #2c3e50; }
        
        .hero { 
            min-height: 100vh; 
            background: linear-gradient(135deg, #228B22 0%, #32CD32 100%);
            display: flex; 
            align-items: center; 
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
        }
        
        .hero h1 { 
            font-family: 'Playfair Display', serif; 
            font-size: clamp(3.5rem, 8vw, 7rem); 
            font-weight: 900;
            margin-bottom: 1rem;
            font-style: italic;
        }
        
        .hero p { 
            font-size: clamp(1.25rem, 3vw, 2rem); 
            margin-bottom: 2.5rem;
            font-weight: 300;
            letter-spacing: 2px;
        }
        
        .btn {
            display: inline-block;
            padding: 1.25rem 3rem;
            background: white;
            color: #228B22;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 700;
            font-size: 1.125rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }
        
        .menu {
            padding: 6rem 2rem;
            background: #f8f9fa;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        h2 {
            font-family: 'Playfair Display', serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            text-align: center;
            margin-bottom: 4rem;
            color: #228B22;
            font-style: italic;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 3rem;
        }
        
        .dish-card {
            background: white;
            padding: 0;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            overflow: hidden;
            transition: transform 0.3s ease;
        }
        
        .dish-card:hover {
            transform: translateY(-10px);
        }
        
        .dish-image {
            height: 250px;
            background: linear-gradient(135deg, #228B22 0%, #32CD32 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 5rem;
        }
        
        .dish-content {
            padding: 2rem;
        }
        
        .dish-card h3 {
            font-family: 'Playfair Display', serif;
            font-size: 2rem;
            margin-bottom: 1rem;
            color: #228B22;
        }
        
        .dish-card p {
            color: #666;
            line-height: 1.8;
            margin-bottom: 1rem;
        }
        
        .price {
            font-size: 1.5rem;
            font-weight: 700;
            color: #228B22;
        }
        
        .cta {
            padding: 6rem 2rem;
            background: linear-gradient(135deg, #228B22 0%, #32CD32 100%);
            text-align: center;
            color: white;
        }
        
        .cta h2 {
            color: white;
        }
        
        footer {
            background: #1a1a1a;
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <section class="hero">
        <div>
            <h1>🍕 Bella Italia</h1>
            <p>AUTÉNTICA COCINA ITALIANA</p>
            <a href="#menu" class="btn">Ver Menú</a>
        </div>
    </section>
    
    <section class="menu">
        <div class="container">
            <h2>Nuestros Platos Especiales</h2>
            <div class="grid">
                <div class="dish-card">
                    <div class="dish-image">🍝</div>
                    <div class="dish-content">
                        <h3>Pasta Carbonara</h3>
                        <p>Receta tradicional romana con panceta, huevo y pecorino</p>
                        <div class="price">$18.99</div>
                    </div>
                </div>
                <div class="dish-card">
                    <div class="dish-image">🍕</div>
                    <div class="dish-content">
                        <h3>Pizza Margherita</h3>
                        <p>Masa artesanal, salsa de tomate, mozzarella fresca y albahaca</p>
                        <div class="price">$16.99</div>
                    </div>
                </div>
                <div class="dish-card">
                    <div class="dish-image">🥗</div>
                    <div class="dish-content">
                        <h3>Ensalada Caprese</h3>
                        <p>Tomates frescos, mozzarella di bufala, albahaca y aceite de oliva</p>
                        <div class="price">$12.99</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta">
        <div class="container">
            <h2>Reserva Tu Mesa</h2>
            <p>Disfruta de una experiencia culinaria inolvidable</p>
            <a href="#reservas" class="btn">Reservar Ahora</a>
        </div>
    </section>
    
    <footer>
        <p>&copy; 2025 Bella Italia. Todos los derechos reservados.</p>
    </footer>
</body>
</html>`,

    agencia: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Creative Agency - Marketing Digital Innovador</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700;900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #1a1a1a; }
        
        .hero { 
            min-height: 100vh; 
            background: linear-gradient(135deg, #FF1493 0%, #FF69B4 100%);
            display: flex; 
            align-items: center; 
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
        }
        
        .hero h1 { 
            font-family: 'Poppins', sans-serif; 
            font-size: clamp(3rem, 8vw, 6rem); 
            font-weight: 900;
            margin-bottom: 1.5rem;
            text-transform: uppercase;
        }
        
        .hero p { 
            font-size: clamp(1.25rem, 3vw, 2rem); 
            margin-bottom: 3rem;
            font-weight: 600;
        }
        
        .btn {
            display: inline-block;
            padding: 1.5rem 3.5rem;
            background: white;
            color: #FF1493;
            text-decoration: none;
            border-radius: 50px;
            font-weight: 700;
            font-size: 1.25rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        
        .btn:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 20px 50px rgba(0,0,0,0.4);
        }
        
        .services {
            padding: 6rem 2rem;
            background: #fff;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        h2 {
            font-family: 'Poppins', sans-serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            text-align: center;
            margin-bottom: 4rem;
            font-weight: 900;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2.5rem;
        }
        
        .service-card {
            background: linear-gradient(135deg, #FF1493 0%, #FF69B4 100%);
            padding: 3rem;
            border-radius: 30px;
            color: white;
            transition: all 0.3s ease;
        }
        
        .service-card:hover {
            transform: translateY(-15px) rotate(-2deg);
            box-shadow: 0 25px 50px rgba(255, 20, 147, 0.3);
        }
        
        .service-icon {
            font-size: 4rem;
            margin-bottom: 1.5rem;
        }
        
        .service-card h3 {
            font-size: 2rem;
            margin-bottom: 1rem;
            font-weight: 900;
        }
        
        .service-card p {
            line-height: 1.8;
            opacity: 0.95;
        }
        
        .cta {
            padding: 6rem 2rem;
            background: linear-gradient(135deg, #FF1493 0%, #FF69B4 100%);
            text-align: center;
            color: white;
        }
        
        footer {
            background: #1a1a1a;
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <section class="hero">
        <div>
            <h1>📱 Creative Agency</h1>
            <p>Creatividad Sin Límites</p>
            <a href="#servicios" class="btn">Nuestros Servicios</a>
        </div>
    </section>
    
    <section class="services">
        <div class="container">
            <h2>Lo Que Hacemos</h2>
            <div class="grid">
                <div class="service-card">
                    <div class="service-icon">🎨</div>
                    <h3>Branding</h3>
                    <p>Creamos identidades de marca únicas que conectan con tu audiencia</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">📱</div>
                    <h3>Social Media</h3>
                    <p>Estrategias de redes sociales que generan engagement y conversiones</p>
                </div>
                <div class="service-card">
                    <div class="service-icon">🚀</div>
                    <h3>Marketing Digital</h3>
                    <p>Campañas integrales que impulsan el crecimiento de tu negocio</p>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta">
        <div class="container">
            <h2>¿Listo Para Crecer?</h2>
            <p>Agenda una consulta gratuita con nuestro equipo</p>
            <a href="#contacto" class="btn">Hablemos</a>
        </div>
    </section>
    
    <footer>
        <p>&copy; 2025 Creative Agency. Todos los derechos reservados.</p>
    </footer>
</body>
</html>`,

    elearning: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LearnHub - Educación del Futuro</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #1a1a1a; }
        
        .hero { 
            min-height: 100vh; 
            background: linear-gradient(135deg, #4169E1 0%, #1E90FF 100%);
            display: flex; 
            align-items: center; 
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
        }
        
        .hero h1 { 
            font-family: 'Outfit', sans-serif; 
            font-size: clamp(3rem, 8vw, 6rem); 
            font-weight: 900;
            margin-bottom: 1.5rem;
        }
        
        .hero p { 
            font-size: clamp(1.25rem, 3vw, 2rem); 
            margin-bottom: 3rem;
            opacity: 0.95;
        }
        
        .btn {
            display: inline-block;
            padding: 1.25rem 3rem;
            background: white;
            color: #4169E1;
            text-decoration: none;
            border-radius: 12px;
            font-weight: 700;
            font-size: 1.125rem;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.3);
        }
        
        .courses {
            padding: 6rem 2rem;
            background: #f8f9fa;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        h2 {
            font-family: 'Outfit', sans-serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            text-align: center;
            margin-bottom: 4rem;
            font-weight: 900;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2.5rem;
        }
        
        .course-card {
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
        }
        
        .course-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        
        .course-header {
            background: linear-gradient(135deg, #4169E1 0%, #1E90FF 100%);
            padding: 3rem 2rem;
            text-align: center;
            color: white;
        }
        
        .course-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
        }
        
        .course-content {
            padding: 2rem;
        }
        
        .course-card h3 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
            color: #4169E1;
            font-weight: 700;
        }
        
        .course-card p {
            color: #666;
            line-height: 1.8;
            margin-bottom: 1.5rem;
        }
        
        .course-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 1rem;
            border-top: 1px solid #eee;
        }
        
        .duration {
            color: #999;
            font-size: 0.9rem;
        }
        
        .price {
            font-size: 1.5rem;
            font-weight: 700;
            color: #4169E1;
        }
        
        .cta {
            padding: 6rem 2rem;
            background: linear-gradient(135deg, #4169E1 0%, #1E90FF 100%);
            text-align: center;
            color: white;
        }
        
        .cta h2 {
            color: white;
        }
        
        footer {
            background: #1a1a1a;
            color: white;
            padding: 3rem 2rem;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <section class="hero">
        <div>
            <h1>🎓 LearnHub</h1>
            <p>Educación del Futuro, Hoy</p>
            <a href="#cursos" class="btn">Explorar Cursos</a>
        </div>
    </section>
    
    <section class="courses">
        <div class="container">
            <h2>Cursos Populares</h2>
            <div class="grid">
                <div class="course-card">
                    <div class="course-header">
                        <div class="course-icon">💻</div>
                        <h3>Desarrollo Web</h3>
                    </div>
                    <div class="course-content">
                        <p>Aprende a crear sitios web modernos desde cero con HTML, CSS y JavaScript</p>
                        <div class="course-meta">
                            <span class="duration">12 semanas</span>
                            <span class="price">$299</span>
                        </div>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-header">
                        <div class="course-icon">📊</div>
                        <h3>Data Science</h3>
                    </div>
                    <div class="course-content">
                        <p>Domina el análisis de datos y machine learning con Python</p>
                        <div class="course-meta">
                            <span class="duration">16 semanas</span>
                            <span class="price">$399</span>
                        </div>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-header">
                        <div class="course-icon">🎨</div>
                        <h3>Diseño UX/UI</h3>
                    </div>
                    <div class="course-content">
                        <p>Crea experiencias de usuario excepcionales y diseños impactantes</p>
                        <div class="course-meta">
                            <span class="duration">10 semanas</span>
                            <span class="price">$249</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta">
        <div class="container">
            <h2>Empieza Tu Aprendizaje Hoy</h2>
            <p>Acceso ilimitado a todos los cursos por solo $49/mes</p>
            <a href="#registro" class="btn">Comenzar Gratis</a>
        </div>
    </section>
    
    <footer>
        <p>&copy; 2025 LearnHub. Todos los derechos reservados.</p>
    </footer>
</body>
</html>`
};

// Variables globales
let currentTemplate = '';
let currentTemplateName = '';

// Función para mostrar plantilla en modal
function showTemplate(templateName) {
    currentTemplate = templates[templateName];
    currentTemplateName = templateName;

    const modal = document.getElementById('templateModal');
    const frame = document.getElementById('templateFrame');
    const title = document.getElementById('modalTitle');

    // Crear blob URL para el iframe
    const blob = new Blob([currentTemplate], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    frame.src = url;
    title.textContent = `Vista Previa - ${getTemplateName(templateName)}`;
    modal.classList.add('active');

    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
}

// Función para cerrar modal
function closeModal() {
    const modal = document.getElementById('templateModal');
    const frame = document.getElementById('templateFrame');

    modal.classList.remove('active');
    frame.src = '';
    document.body.style.overflow = '';
}

// Función para descargar plantilla
function downloadTemplate() {
    if (!currentTemplate) return;

    const blob = new Blob([currentTemplate], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = `${currentTemplateName}-landing-page.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showNotification('✅ Plantilla descargada exitosamente');
}

// Función para obtener nombre de plantilla
function getTemplateName(key) {
    const names = {
        cafeteria: 'Cafetería Artesanal',
        gimnasio: 'Gimnasio Fitness',
        startup: 'Tech Startup',
        restaurante: 'Restaurante Gourmet',
        agencia: 'Agencia Digital',
        elearning: 'Plataforma E-learning'
    };
    return names[key] || key;
}

// Función para mostrar notificaciones
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: #1f2937;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Agregar animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Cerrar modal con tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Smooth scroll para los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log('✨ Landing Pages Showcase cargado correctamente');
console.log(`📦 ${Object.keys(templates).length} plantillas disponibles`);
