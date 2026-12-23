document.querySelectorAll('.card').forEach((card) => {
  const iconButton = card.querySelector('.card__icon-button');
  const heart = iconButton.querySelector('.like-icon');
  const likeButton = card.querySelector('.card__like-button');
  const label = likeButton.querySelector('.button__text');
  let labelTimer;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));

    clearTimeout(labelTimer);
    labelTimer = setTimeout(() => {
      label.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
