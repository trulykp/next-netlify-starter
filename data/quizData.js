export const topics = [
  {
    id: 'nba',
    name: 'NBA',
    emoji: '🏀',
    colorClass: 'topic-nba'
  },
  {
    id: 'computers',
    name: 'Computer History',
    emoji: '💻',
    colorClass: 'topic-computers'
  },
  {
    id: 'popculture',
    name: 'Pop Culture',
    emoji: '🎬',
    colorClass: 'topic-popculture'
  },
  {
    id: 'starwars',
    name: 'Star Wars',
    emoji: '⭐',
    colorClass: 'topic-starwars'
  }
];

export const questions = {
  nba: [
    {
      question: "Which player has won the most NBA championships?",
      options: ["Michael Jordan", "Bill Russell", "LeBron James", "Kareem Abdul-Jabbar"],
      correct: 1
    },
    {
      question: "What year was the NBA founded?",
      options: ["1936", "1946", "1956", "1966"],
      correct: 1
    },
    {
      question: "Which team has won the most NBA championships?",
      options: ["Los Angeles Lakers", "Chicago Bulls", "Boston Celtics", "Golden State Warriors"],
      correct: 2
    },
    {
      question: "Who holds the record for most points scored in a single NBA game?",
      options: ["Kobe Bryant", "Michael Jordan", "Wilt Chamberlain", "LeBron James"],
      correct: 2
    },
    {
      question: "Which player is known as 'The Greek Freak'?",
      options: ["Luka Doncic", "Giannis Antetokounmpo", "Nikola Jokic", "Kristaps Porzingis"],
      correct: 1
    }
  ],
  computers: [
    {
      question: "Who is considered the 'father of the computer'?",
      options: ["Alan Turing", "Charles Babbage", "John von Neumann", "Ada Lovelace"],
      correct: 1
    },
    {
      question: "What was the name of the first electronic general-purpose computer?",
      options: ["UNIVAC", "ENIAC", "IBM 701", "Colossus"],
      correct: 1
    },
    {
      question: "In what year was the first Apple Macintosh released?",
      options: ["1982", "1984", "1986", "1988"],
      correct: 1
    },
    {
      question: "What programming language was created by Dennis Ritchie in 1972?",
      options: ["Pascal", "FORTRAN", "C", "BASIC"],
      correct: 2
    },
    {
      question: "What does 'HTTP' stand for?",
      options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "Hybrid Text Transmission Protocol", "HyperText Technical Program"],
      correct: 0
    }
  ],
  popculture: [
    {
      question: "Which artist released the album 'Thriller' in 1982?",
      options: ["Prince", "Michael Jackson", "Madonna", "Whitney Houston"],
      correct: 1
    },
    {
      question: "What TV show featured the characters Ross, Rachel, Monica, Chandler, Joey, and Phoebe?",
      options: ["How I Met Your Mother", "Seinfeld", "Friends", "The Office"],
      correct: 2
    },
    {
      question: "Which movie won the Academy Award for Best Picture in 2020?",
      options: ["1917", "Joker", "Parasite", "Once Upon a Time in Hollywood"],
      correct: 2
    },
    {
      question: "Who wrote the Harry Potter book series?",
      options: ["Stephen King", "J.R.R. Tolkien", "J.K. Rowling", "George R.R. Martin"],
      correct: 2
    },
    {
      question: "What is the highest-grossing film of all time (not adjusted for inflation)?",
      options: ["Avengers: Endgame", "Avatar", "Titanic", "Star Wars: The Force Awakens"],
      correct: 1
    }
  ],
  starwars: [
    {
      question: "What is the name of Han Solo's ship?",
      options: ["X-Wing", "TIE Fighter", "Millennium Falcon", "Star Destroyer"],
      correct: 2
    },
    {
      question: "What color is Mace Windu's lightsaber?",
      options: ["Blue", "Green", "Red", "Purple"],
      correct: 3
    },
    {
      question: "What planet is Luke Skywalker from?",
      options: ["Naboo", "Tatooine", "Alderaan", "Coruscant"],
      correct: 1
    },
    {
      question: "Who is Anakin Skywalker's Jedi Master?",
      options: ["Yoda", "Mace Windu", "Obi-Wan Kenobi", "Qui-Gon Jinn"],
      correct: 2
    },
    {
      question: "What species is Chewbacca?",
      options: ["Ewok", "Wookiee", "Gungan", "Twi'lek"],
      correct: 1
    }
  ]
};

// Function to get a random selection of questions across all topics
export function getQuizQuestions(count = 5) {
  const allQuestions = [];

  // Get all questions with their topic info
  Object.entries(questions).forEach(([topicId, topicQuestions]) => {
    const topic = topics.find(t => t.id === topicId);
    topicQuestions.forEach(q => {
      allQuestions.push({
        ...q,
        topic: topic.name,
        topicId: topicId,
        topicClass: topic.colorClass
      });
    });
  });

  // Shuffle and pick the requested count
  const shuffled = allQuestions.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Function to get questions for a specific topic
export function getTopicQuestions(topicId, count = 5) {
  const topic = topics.find(t => t.id === topicId);
  const topicQuestions = questions[topicId] || [];

  return topicQuestions.slice(0, count).map(q => ({
    ...q,
    topic: topic.name,
    topicId: topicId,
    topicClass: topic.colorClass
  }));
}
