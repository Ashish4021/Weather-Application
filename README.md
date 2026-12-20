# Quiz Master 

A modern and responsive Quiz Application built using **HTML, CSS, and JavaScript**. This application allows users to test their IQ by answering multiple-choice questions within a limited time.

## Features

- Welcome page with a Start Quiz button.
- Instructions page before starting the quiz.
- Username input functionality.
- Multiple-choice questions (MCQs).
- Four options for each question.
- Only one option can be selected per question.
- 10-second timer for every question.
- Automatic navigation to the next question when time runs out.
- Previous and Next buttons for question navigation.
- Selected answers are saved when navigating between questions.
- Progress bar to display remaining time.
- Final score calculation.
- Personalized result message based on performance.
- Restart Quiz functionality.
- Fully responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- **HTML5** – To create the structure of the application.
- **CSS3** – To design and style the application.
- **JavaScript** – To implement quiz functionality and interactivity.

##  Project Structure

```text
Quiz-Master/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    ├── questions.js
    └── script.js
```

##  How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all files are arranged in the correct folders.
4. Open `index.html` in your browser.
5. You can also use the Live Server extension in VS Code.

##  How to Play

1. Open the Quiz Master application.
2. Click on the **Start Quiz** button.
3. Read the quiz instructions.
4. Enter your username.
5. Click on **Continue** to start the quiz.
6. Select one correct option from the four available options.
7. Click **Next** to move to the next question.
8. Use the **Previous** button to revisit previous questions.
9. Each question has a 10-second time limit.
10. After completing the quiz, your final score will be displayed.
11. Click **Restart Quiz** to play again.

##  Questions Format

All quiz questions are stored in the `questions.js` file.

Each question contains:
- `question` – The actual question.
- `options` – Four multiple-choice options.
- `answer` – Index of the correct answer.

Example:

```javascript
const questions = [
    {
        question: "Which number comes next: 2, 4, 8, 16, ...?",
        options: ["18", "24", "32", "36"],
        answer: 2
    }
];
```

**Note:** Answer indexes start from 0. For example, `answer: 2` means the third option is correct.

##  Design

The application features:
- Modern and elegant user interface.
- Soft and beautiful light colors.
- Rounded cards and buttons.
- Smooth hover effects.
- Responsive layout for different screen sizes.

##  Future Improvements

- Add different difficulty levels.
- Add more quiz categories.
- Add a leaderboard system.
- Store users' highest scores.
- Add sound effects and animations.

##  Author

Created as a practice project to improve my skills in **HTML, CSS, and JavaScript**.



⭐ If you like this project, don't forget to give it a star!

**Thank you for visiting Quiz Master!**
