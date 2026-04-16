let data = [
  {
    id: 1,
    paragraph: "Java is a powerful, object-oriented programming language widely used for building enterprise-level applications, Android apps, and large systems. It follows the principle of write once, run anywhere using the Java Virtual Machine (JVM)."
  },
  {
    id: 2,
    paragraph: "Python is a high-level, easy-to-learn programming language known for its simple syntax and readability. It is widely used in web development, data science, artificial intelligence, automation, and scripting."
  },
  {
    id: 3,
    paragraph: "JavaScript is a versatile programming language mainly used for web development. It allows developers to create interactive and dynamic web pages, and it runs directly in the browser as well as on servers using Node.js."
  }
];

const container = document.getElementById('card-container');

function renderCards() {
    let cardsHTML = "";
    for (let i = 0; i < data.length; i++) {
        const item = data[i];
        cardsHTML += `
            <div class="card">
                <div class="card-header theme-${item.id}">
                    ${item.id}
                </div>
                <div class="card-body">
                    <p>${item.paragraph}</p>
                </div>
                <button class="btn-read theme-${item.id}">Read More</button>
            </div>
        `;
    }
    container.innerHTML = cardsHTML;
}
renderCards();