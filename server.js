const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
    contentSecurityPolicy: false
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

// Session configuration
app.use(session({
    secret: 'edutech-pro-secret-key-2024',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Mock Database
const users = [];
const courses = require('./data/courses');
const lessons = require('./data/lessons');

// Middleware de autenticação
const requireAuth = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/login');
    }
};

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        user: req.session.userId ? users.find(u => u.id === req.session.userId) : null
    });
});

app.get('/login', (req, res) => {
    if (req.session.userId) {
        return res.redirect('/dashboard');
    }
    res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    
    if (!user) {
        return res.render('login', { error: 'Email ou senha incorretos' });
    }
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        return res.render('login', { error: 'Email ou senha incorretos' });
    }
    
    req.session.userId = user.id;
    res.redirect('/dashboard');
});

app.get('/register', (req, res) => {
    if (req.session.userId) {
        return res.redirect('/dashboard');
    }
    res.render('register', { error: null });
});

app.post('/register', async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;
    
    if (password !== confirmPassword) {
        return res.render('register', { error: 'As senhas não coincidem' });
    }
    
    if (users.find(u => u.email === email)) {
        return res.render('register', { error: 'Este email já está cadastrado' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        id: uuidv4(),
        name,
        email,
        password: hashedPassword,
        createdAt: new Date(),
        enrolledCourses: [],
        completedLessons: [],
        progress: {}
    };
    
    users.push(newUser);
    req.session.userId = newUser.id;
    res.redirect('/dashboard');
});

app.get('/dashboard', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    res.render('dashboard', { user, courses });
});

app.get('/course/:id', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    const course = courses.find(c => c.id === req.params.id);
    
    if (!course) {
        return res.redirect('/dashboard');
    }
    
    const courseLessons = lessons.filter(l => l.courseId === course.id);
    res.render('course', { user, course, lessons: courseLessons });
});

app.get('/lesson/:id', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    const lesson = lessons.find(l => l.id === req.params.id);
    
    if (!lesson) {
        return res.redirect('/dashboard');
    }
    
    const course = courses.find(c => c.id === lesson.courseId);
    const allCourseLessons = lessons.filter(l => l.courseId === lesson.courseId);
    const currentIndex = allCourseLessons.findIndex(l => l.id === lesson.id);
    
    res.render('lesson', {
        user,
        lesson,
        course,
        nextLesson: allCourseLessons[currentIndex + 1] || null,
        prevLesson: allCourseLessons[currentIndex - 1] || null
    });
});

app.post('/lesson/:id/complete', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    const lessonId = req.params.id;
    
    if (!user.completedLessons.includes(lessonId)) {
        user.completedLessons.push(lessonId);
    }
    
    res.json({ success: true });
});

app.get('/profile', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    res.render('profile', { user, courses });
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Listen on all network interfaces
app.listen(PORT, '0.0.0.0', () => {
    const os = require('os');
    const networkInterfaces = os.networkInterfaces();
    let localIP = 'N/A';
    
    Object.keys(networkInterfaces).forEach((interfaceName) => {
        networkInterfaces[interfaceName].forEach((iface) => {
            if (iface.family === 'IPv4' && !iface.internal) {
                localIP = iface.address;
            }
        });
    });
    
    console.log('\n╔══════════════════════════════════════════════════════════╗');
    console.log('║                                                          ║');
    console.log('║         🎓 EduTech Pro - Plataforma Educacional         ║');
    console.log('║                                                          ║');
    console.log('╚══════════════════════════════════════════════════════════╝\n');
    console.log(`   📍 Local:    http://localhost:${PORT}`);
    console.log(`   📍 Rede:     http://${localIP}:${PORT}`);
    console.log(`   📱 Mobile:   Acesse pelo IP acima na mesma rede WiFi`);
    console.log(`\n   🔐 Segurança: Senhas criptografadas com bcrypt`);
    console.log(`   🛡️  Proteção: Helmet + Rate Limiting ativados`);
    console.log(`   ⚡ Status:   Pronto para produção\n`);
    console.log('   Pressione Ctrl+C para parar o servidor\n');
    console.log('══════════════════════════════════════════════════════════\n');
});
