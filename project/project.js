const btnHelpful = document.getElementById('btnHelpful');
const btnImprove = document.getElementById('btnImprove');
const btnLearnMore = document.getElementById('btnLearnMore');
const demoParagraph = document.getElementById('demo');

    btnHelpful.addEventListener('click', () => {
        alert("Thank you for your feedback! We appreciate your feedback!");
    });

    btnImprove.addEventListener('click', () => {
        alert("Thank you for your feedback! We will work on improving our services.");
    });

    btnLearnMore.addEventListener('click', () => {
        demoParagraph.innerHTML = "Document Saathi 2026 is an innovative digital platform designed to simplify the complex process of creating, managing, and obtaining essential paperwork through a user-centric automated interface. By integrating a vast library of professionally crafted templates with intuitive document generation technology, the website allows users to input their specific details and instantly produce customized files ranging from legal affidavits and business contracts to academic reports. The platforms primary goal is to bridge the gap between technical documentation requirements and everyday users, providing a seamless downloadable experience that ensures every file is formatted to industry standards. Whether for personal use, small business operations, or institutional needs, Document Saathi 2026 serves as a reliable digital companion that saves time, reduces errors, and democratizes access to high-quality documentation.";

});
const helpButton = document.getElementById('submitHelp');
const feedbackButton = document.getElementById('submitFeedback');

helpButton.addEventListener('click', function() {
    alert('Thank You! We will get back to you through mail!');
});

feedbackButton.addEventListener('click', function() {
    alert('Thank You! Your feedback is valuable.');
});

function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}

 let faqs = [
      { question: "What is a document-based website?", answer: "A website that organizes content like guides or tutorials." },
      { question: "How do I navigate the documentation?", answer: "Use the menu, search bar, or browse categories." },
      { question: "Are the tutorials beginner-friendly?", answer: "Yes, they start with basic concepts and go to advanced topics." },
      { question: "Can I contribute to the documentation?", answer: "Yes, some websites allow contributions via GitHub or forms." },
      { question: "Can I search for specific topics?", answer: "Yes, most document websites have a search feature." }
    ];

    let container = document.getElementById("faqContainer");

    for (let i = 0; i < faqs.length; i++) {
      let item = document.createElement("div");
      item.className = "faq-item";

      let question = document.createElement("div");
      question.className = "faq-question";
      question.innerText = faqs[i].question;

      let answer = document.createElement("div");
      answer.className = "faq-answer";
      answer.innerText = faqs[i].answer;

      question.addEventListener("click", function() {
        if (answer.style.display === "block") {
          answer.style.display = "none";
        } else {
          answer.style.display = "block";
        }
      });

      item.appendChild(question);
      item.appendChild(answer);
      container.appendChild(item);
    };