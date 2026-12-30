
// ALVIRO QUESTION BANK

const questionBank = [

    {
        id: 1,
        subject: "Mathematics",
        topic: "Number Systems",
        difficulty: "Easy",
        question: "Which of the following is an irrational number?",
        options: [
            "0.5",
            "√2",
            "3/4",
            "0.25"
        ],
        answer: 1,
        explanation: "√2 cannot be expressed as a ratio of two integers."
    },

    {
        id: 2,
        subject: "Physics",
        topic: "Motion",
        difficulty: "Medium",
        question: "What is the SI unit of velocity?",
        options: [
            "Metre",
            "Metre per second",
            "Newton",
            "Joule"
        ],
        answer: 1,
        explanation: "Velocity is measured in metres per second (m/s)."
    },

    {
        id: 3,
        subject: "Chemistry",
        topic: "Atomic Structure",
        difficulty: "Easy",
        question: "Which particle carries a negative charge?",
        options: [
            "Proton",
            "Neutron",
            "Electron",
            "Nucleus"
        ],
        answer: 2,
        explanation: "An electron carries a negative electric charge."
    },

    {
        id: 4,
        subject: "Biology",
        topic: "Cell Biology",
        difficulty: "Easy",
        question: "Which organelle is mainly responsible for energy release in a cell?",
        options: [
            "Ribosome",
            "Mitochondrion",
            "Nucleus",
            "Vacuole"
        ],
        answer: 1,
        explanation: "Mitochondria are major sites of cellular respiration."
    },

    {
        id: 5,
        subject: "Use of English",
        topic: "Grammar",
        difficulty: "Easy",
        question: "Choose the correctly spelt word.",
        options: [
            "Accomodation",
            "Acommodation",
            "Accommodation",
            "Acomodation"
        ],
        answer: 2,
        explanation: "Accommodation is spelt with double c and double m."
    }

];

// Random question selector
function getRandomQuestions(subject, count) {

    const availableQuestions = questionBank.filter(
        question => question.subject === subject
    );

    const shuffled = [...availableQuestions].sort(
        () => Math.random() - 0.5
    );

    return shuffled.slice(0, count);
}

