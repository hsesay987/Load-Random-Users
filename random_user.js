const userContainer = document.getElementById("user_cards");
const loadMoreBtn = document.getElementById("load_more");

function fetchUsers(count = 6) {
    fetch(`https://randomuser.me/api/?results=${count}`)
        .then(res => res.json())
        .then(data => {
            data.results.forEach(user => {
                const col = document.createElement('div');
                col.className = "col s12 m6 l4";

                const card = document.createElement('div');
                card.className = "card hoverable";

                const cardImg = document.createElement('div');
                cardImg.className = "card-image";

                const img = document.createElement('img');
                img.className = "user-image";
                img.src = user.picture.large;

                const cardContent = document.createElement('div');
                cardContent.className = "card-content";

                const name = document.createElement('h6');
                name.className = "center-align";
                name.textContent = `${user.name.first} ${user.name.last}`;

                const location = document.createElement('p');
                location.textContent = `📍 ${user.location.city}, ${user.location.country}`;

                const email = document.createElement('p');
                email.textContent = `✉️ ${user.email}`;

                const phone = document.createElement('p');
                phone.textContent = `📞 ${user.phone}`;

                const gender = document.createElement('p');
                gender.textContent = `🧬 ${user.gender}`;

                const age = document.createElement('p');
                age.textContent = `🎂 ${user.dob.age} years old (Born: ${new Date(user.dob.date).toLocaleDateString()})`;

                cardContent.appendChild(name);
                cardContent.appendChild(location);
                cardContent.appendChild(email);
                cardContent.appendChild(phone);
                cardContent.appendChild(gender);
                cardContent.appendChild(age);

                cardImg.appendChild(img);
                card.appendChild(cardImg);
                card.appendChild(cardContent);
                col.appendChild(card);
                userContainer.appendChild(col);
            });
        })
        .catch(err => {
            console.error("Fetch error:", err);
        });
}

loadMoreBtn.addEventListener('click', () => fetchUsers());

// Initial load
fetchUsers();
