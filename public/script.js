const userCard = document.getElementById('userCard');
const loadingScreen = document.getElementById('loadingScreen');
const errorMessage = document.getElementById('errorMessage');
const userPicture = document.getElementById('userPicture');
const userName = document.getElementById('userName');
const userCountry = document.getElementById('userCountry');
const getData = document.getElementById('getData');

let isFetching = false;

function showLoading() {
  errorMessage.classList.add('hidden');
  loadingScreen.classList.remove('hidden');
  userCard.classList.remove('opacity-100');
  userCard.classList.add('opacity-0');
  userCard.classList.add('hidden');
}

function showCard() {
  loadingScreen.classList.add('hidden');
  userCard.classList.remove('hidden');
  void userCard.offsetWidth;
  userCard.classList.remove('opacity-0');
  userCard.classList.add('opacity-100');
}

function showError(message) {
  loadingScreen.classList.add('hidden');
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
}

async function loadUser() {
  if (isFetching) return; // Debounce: ignore clicks while a fetch is in progress
  isFetching = true;
  getData.disabled = true;

  showLoading();

  try {
    const res = await fetch('https://randomuser.me/api');
    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    const { results } = await res.json();
    const user = results[0];
    userPicture.src = "";
    userPicture.src = user.picture.large;
    userPicture.alt = `Profile picture of ${user.name.first} ${user.name.last}`;
    userName.textContent = `${user.name.first} ${user.name.last}`;
    userCountry.textContent = `📍 ${user.location.country}`;
    showCard();
  } catch (error) {
    showError(`Failed to load user. ${error.message || 'Please try again.'}`);
  } finally {
    isFetching = false;
    getData.disabled = false;
  }
}

getData.addEventListener('click', loadUser);