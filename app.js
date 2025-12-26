let current_q = 0;
let total_points = 0;
let person_name = "";

let my_questions = [
    { 
        question: "What does CSS stand for?", 
        right: "Cascading Style Sheets", 
        choices: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets"] 
    },
    { 
        question: "Which HTML tag is used to define an internal style sheet?", 
        right: "&lt;style&gt;", 
        choices: ["&lt;css&gt;", "&lt;script&gt;", "&lt;style&gt;", "&lt;link&gt;"] 
    },
    { 
        question: "Which property is used to change the background color?", 
        right: "background-color", 
        choices: ["color", "background-color", "bgcolor", "canvas-color"] 
    },
    { 
        question: "How do you add a background color for all &lt;h1&gt; elements?", 
        right: "h1 {background-color: #FFFFFF;}", 
        choices: ["h1.all {background-color: #FFFFFF;}", "all.h1 {background-color: #FFFFFF;}", "h1 {background-color: #FFFFFF;}", "h1 {bg-color: #FFFFFF;}"] 
    },
    { 
        question: "Which CSS property controls the text size?", 
        right: "font-size", 
        choices: ["text-style", "font-weight", "font-size", "text-size"] 
    },
    { 
        question: "What is the correct CSS syntax for making all the &lt;p&gt; elements bold?", 
        right: "p {font-weight: bold;}", 
        choices: ["p {text-size: bold;}", "p {font-weight: bold;}", "p {style: bold;}", "&lt;p style='text-size:bold'&gt;"] 
    },
    { 
        question: "How do you display hyperlinks without an underline?", 
        right: "a {text-decoration: none;}", 
        choices: ["a {decoration: no-underline;}", "a {text-decoration: none;}", "a {underline: none;}", "a {display: no-border;}"] 
    },
    { 
        question: "Which property is used to change the font of an element?", 
        right: "font-family", 
        choices: ["font-family", "font-style", "font-type", "font-weight"] 
    },
    { 
        question: "How do you make the text bold?", 
        right: "font-weight: bold;", 
        choices: ["font: bold;", "font-weight: bold;", "style: bold;", "text-decoration: bold;"] 
    },
    { 
        question: "Which property is used to create space between the element's border and inner content?", 
        right: "padding", 
        choices: ["margin", "spacing", "padding", "border-spacing"] 
    },
    { 
        question: "How do you select an element with id 'demo'?", 
        right: "#demo", 
        choices: [".demo", "demo", "*demo", "#demo"] 
    },
    { 
        question: "How do you select elements with class name 'test'?", 
        right: ".test", 
        choices: ["#test", ".test", "*test", "test"] 
    },
    { 
        question: "What is the default value of the position property?", 
        right: "static", 
        choices: ["relative", "fixed", "absolute", "static"] 
    },
    { 
        question: "Which property is used to change the left margin of an element?", 
        right: "margin-left", 
        choices: ["padding-left", "margin-left", "indent", "left-margin"] 
    },
    { 
        question: "How do you make a list that lists its items with squares?", 
        right: "list-style-type: square;", 
        choices: ["list-type: square;", "list-style-type: square;", "type: square;", "list: square;"] 
    }

];

const signup_form = document.getElementById('reg-form');
const step1 = document.getElementById('registration-card');
const step2 = document.getElementById('quiz-card');
const step3 = document.getElementById('result-card');
const next_button = document.getElementById('next-btn');

signup_form.onsubmit = function(e) {
    e.preventDefault();
    person_name = document.getElementById('name').value;
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
    display_question();
}

function display_question() {
    let data = my_questions[current_q];
    document.getElementById('question-number').innerHTML = "Question " + (current_q + 1) + "/15";
    document.getElementById('question-text').innerHTML = data.question;
    
    let box = document.getElementById('options-container');
    box.innerHTML = "";
    next_button.classList.add('hidden');

    data.choices.forEach(function(item) {
        let btn = document.createElement('button');
        btn.innerHTML = item;
        btn.className = "option";
        btn.onclick = function() {
            verify_answer(btn, item, data.right);
        };
        box.appendChild(btn);
    });
}

function verify_answer(picked_btn, picked_val, correct_val) {
    let all_btns = document.querySelectorAll('.option');
    
    for(let i=0; i < all_btns.length; i++) {
        all_btns[i].classList.add('disabled');
        if(all_btns[i].innerHTML === correct_val) {
            all_btns[i].classList.add('correct');
        }
    }

    if(picked_val === correct_val) {
        total_points++;
        document.getElementById('score').innerHTML = "Score: " + total_points;
    } else {
        picked_btn.classList.add('wrong');
    }
    
    next_button.classList.remove('hidden');
}

next_button.onclick = function() {
    current_q++;
    if(current_q < my_questions.length) {
        display_question();
    } else {
        step2.classList.add('hidden');
        step3.classList.remove('hidden');
        document.getElementById('user-welcome').innerHTML = "Great job, " + person_name + "!";
        document.getElementById('final-score').innerHTML = "Total Score: " + total_points + " / 15";
    }
}