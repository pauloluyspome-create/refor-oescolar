module.exports = [
    // Matemática
    {
        id: 'mat-001',
        courseId: 'matematica',
        title: 'Números e Operações Básicas',
        duration: '15 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Aprenda sobre números naturais, inteiros e as quatro operações fundamentais.',
        content: `
            <h3>Números Naturais</h3>
            <p>Os números naturais são: 0, 1, 2, 3, 4, 5, ...</p>
            
            <h3>Operações Básicas</h3>
            <ul>
                <li><strong>Adição (+):</strong> Juntar quantidades</li>
                <li><strong>Subtração (-):</strong> Tirar ou comparar</li>
                <li><strong>Multiplicação (×):</strong> Adição repetida</li>
                <li><strong>Divisão (÷):</strong> Repartir em partes iguais</li>
            </ul>
            
            <h3>Ordem das Operações</h3>
            <p>Sempre resolva na ordem: Parênteses → Multiplicação/Divisão → Adição/Subtração</p>
        `,
        quiz: {
            question: 'Quanto é 10 + 5 × 2?',
            options: ['25', '20', '30', '15'],
            correctAnswer: 1,
            explanation: 'Primeiro fazemos a multiplicação: 5 × 2 = 10. Depois a adição: 10 + 10 = 20'
        }
    },
    {
        id: 'mat-002',
        courseId: 'matematica',
        title: 'Frações e Números Decimais',
        duration: '18 min',
        order: 2,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Entenda frações, números decimais e suas aplicações práticas.',
        content: `
            <h3>O que são Frações?</h3>
            <p>Uma fração representa uma parte do todo. Ex: 1/2 (um meio)</p>
            
            <h3>Números Decimais</h3>
            <p>São outra forma de representar frações. Ex: 0,5 = 1/2</p>
            
            <h3>Conversões</h3>
            <p>Para converter fração em decimal, divida o numerador pelo denominador.</p>
        `,
        quiz: {
            question: 'Quanto é 1/4 em decimal?',
            options: ['0,25', '0,4', '0,5', '0,75'],
            correctAnswer: 0,
            explanation: '1 dividido por 4 = 0,25'
        }
    },
    
    // Português
    {
        id: 'por-001',
        courseId: 'portugues',
        title: 'Classes Gramaticais - Substantivos',
        duration: '20 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Aprenda sobre substantivos e suas classificações.',
        content: `
            <h3>O que é Substantivo?</h3>
            <p>Substantivo é a palavra que nomeia seres, objetos, lugares, sentimentos, etc.</p>
            
            <h3>Tipos de Substantivos</h3>
            <ul>
                <li><strong>Próprio:</strong> Maria, Brasil, João</li>
                <li><strong>Comum:</strong> pessoa, país, homem</li>
                <li><strong>Concreto:</strong> mesa, cachorro, casa</li>
                <li><strong>Abstrato:</strong> amor, felicidade, tristeza</li>
            </ul>
        `,
        quiz: {
            question: 'Qual palavra é um substantivo próprio?',
            options: ['cidade', 'São Paulo', 'país', 'lugar'],
            correctAnswer: 1,
            explanation: 'São Paulo é um substantivo próprio pois nomeia uma cidade específica'
        }
    },
    
    // Física
    {
        id: 'fis-001',
        courseId: 'fisica',
        title: 'Introdução à Cinemática',
        duration: '22 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Conceitos fundamentais de movimento: posição, velocidade e aceleração.',
        content: `
            <h3>Cinemática</h3>
            <p>É o estudo do movimento dos corpos sem considerar suas causas.</p>
            
            <h3>Conceitos Fundamentais</h3>
            <ul>
                <li><strong>Posição:</strong> Localização do objeto em relação a um ponto de referência</li>
                <li><strong>Velocidade:</strong> Variação da posição no tempo (m/s)</li>
                <li><strong>Aceleração:</strong> Variação da velocidade no tempo (m/s²)</li>
            </ul>
            
            <h3>Fórmula da Velocidade</h3>
            <p>v = Δs / Δt (velocidade = variação de espaço / variação de tempo)</p>
        `,
        quiz: {
            question: 'Um carro percorre 100 km em 2 horas. Qual sua velocidade média?',
            options: ['25 km/h', '50 km/h', '100 km/h', '200 km/h'],
            correctAnswer: 1,
            explanation: 'v = 100 km / 2 h = 50 km/h'
        }
    },
    
    // Química
    {
        id: 'qui-001',
        courseId: 'quimica',
        title: 'Estrutura Atômica',
        duration: '25 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Conheça a estrutura dos átomos e suas partículas fundamentais.',
        content: `
            <h3>O Átomo</h3>
            <p>É a menor parte da matéria que mantém as propriedades de um elemento químico.</p>
            
            <h3>Partículas Subatômicas</h3>
            <ul>
                <li><strong>Prótons:</strong> Carga positiva (+), localizado no núcleo</li>
                <li><strong>Nêutrons:</strong> Sem carga, localizado no núcleo</li>
                <li><strong>Elétrons:</strong> Carga negativa (-), na eletrosfera</li>
            </ul>
            
            <h3>Número Atômico (Z)</h3>
            <p>É o número de prótons no núcleo. Define o elemento químico.</p>
        `,
        quiz: {
            question: 'Onde estão localizados os prótons?',
            options: ['Eletrosfera', 'Núcleo', 'Fora do átomo', 'Nas ligações'],
            correctAnswer: 1,
            explanation: 'Os prótons ficam no núcleo do átomo, junto com os nêutrons'
        }
    },
    
    // Biologia
    {
        id: 'bio-001',
        courseId: 'biologia',
        title: 'A Célula - Unidade da Vida',
        duration: '20 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Descubra a estrutura e função das células, unidades básicas da vida.',
        content: `
            <h3>O que é uma Célula?</h3>
            <p>É a menor unidade viva dos organismos. Todo ser vivo é formado por células.</p>
            
            <h3>Tipos de Células</h3>
            <ul>
                <li><strong>Procariontes:</strong> Sem núcleo definido (bactérias)</li>
                <li><strong>Eucariontes:</strong> Com núcleo (animais, plantas, fungos)</li>
            </ul>
            
            <h3>Principais Organelas</h3>
            <ul>
                <li>Núcleo - Material genético</li>
                <li>Mitocôndria - Produção de energia</li>
                <li>Ribossomos - Síntese de proteínas</li>
            </ul>
        `,
        quiz: {
            question: 'Qual organela é responsável pela produção de energia?',
            options: ['Núcleo', 'Ribossomo', 'Mitocôndria', 'Vacúolo'],
            correctAnswer: 2,
            explanation: 'A mitocôndria é conhecida como a "usina de energia" da célula'
        }
    },
    
    // História
    {
        id: 'his-001',
        courseId: 'historia',
        title: 'Descobrimento do Brasil',
        duration: '18 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'A chegada dos portugueses ao Brasil em 1500.',
        content: `
            <h3>22 de Abril de 1500</h3>
            <p>Pedro Álvares Cabral chega ao território que seria chamado de Brasil.</p>
            
            <h3>Contexto Histórico</h3>
            <ul>
                <li>Era das Grandes Navegações</li>
                <li>Portugal buscava rota para as Índias</li>
                <li>Tratado de Tordesilhas (1494)</li>
            </ul>
            
            <h3>Primeiros Habitantes</h3>
            <p>Os portugueses encontraram diversos povos indígenas já vivendo aqui.</p>
        `,
        quiz: {
            question: 'Em que ano o Brasil foi descoberto?',
            options: ['1492', '1500', '1510', '1494'],
            correctAnswer: 1,
            explanation: 'O Brasil foi descoberto em 22 de abril de 1500'
        }
    },
    
    // Geografia
    {
        id: 'geo-001',
        courseId: 'geografia',
        title: 'Cartografia - Lendo Mapas',
        duration: '17 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Aprenda a interpretar mapas e entender coordenadas geográficas.',
        content: `
            <h3>Cartografia</h3>
            <p>É a ciência que estuda e produz mapas.</p>
            
            <h3>Elementos do Mapa</h3>
            <ul>
                <li><strong>Título:</strong> Indica o tema do mapa</li>
                <li><strong>Legenda:</strong> Explica os símbolos usados</li>
                <li><strong>Escala:</strong> Relação entre distâncias reais e no mapa</li>
                <li><strong>Rosa dos Ventos:</strong> Indica os pontos cardeais</li>
            </ul>
            
            <h3>Coordenadas Geográficas</h3>
            <p>Latitude e Longitude permitem localizar qualquer ponto na Terra.</p>
        `,
        quiz: {
            question: 'O que indica a escala de um mapa?',
            options: ['A direção norte', 'A relação entre distâncias', 'A altitude', 'O clima'],
            correctAnswer: 1,
            explanation: 'A escala mostra a relação entre a distância no mapa e a distância real'
        }
    },
    
    // Inglês
    {
        id: 'ing-001',
        courseId: 'ingles',
        title: 'Basic Greetings and Introductions',
        duration: '15 min',
        order: 1,
        videoUrl: 'https://www.youtube.com/embed/example',
        description: 'Learn how to greet people and introduce yourself in English.',
        content: `
            <h3>Greetings (Saudações)</h3>
            <ul>
                <li>Hello / Hi - Olá</li>
                <li>Good morning - Bom dia</li>
                <li>Good afternoon - Boa tarde</li>
                <li>Good evening - Boa noite (ao chegar)</li>
                <li>Good night - Boa noite (ao sair)</li>
            </ul>
            
            <h3>Introducing Yourself</h3>
            <p><strong>My name is...</strong> - Meu nome é...</p>
            <p><strong>I am from...</strong> - Eu sou de...</p>
            <p><strong>Nice to meet you</strong> - Prazer em conhecê-lo</p>
            
            <h3>Common Questions</h3>
            <ul>
                <li>What's your name? - Qual é seu nome?</li>
                <li>How are you? - Como você está?</li>
                <li>Where are you from? - De onde você é?</li>
            </ul>
        `,
        quiz: {
            question: 'How do you say "Bom dia" in English?',
            options: ['Good night', 'Good morning', 'Good evening', 'Hello'],
            correctAnswer: 1,
            explanation: 'Good morning = Bom dia'
        }
    }
];
