const applyProfile = (profile) => {
  const brandNameEls = document.querySelectorAll('[data-brand-name]');
  brandNameEls.forEach((el) => {
    el.textContent = profile.brand.name;
  });

  const taglineEls = document.querySelectorAll('[data-brand-tagline]');
  taglineEls.forEach((el) => {
    el.textContent = profile.brand.tagline;
  });

  const headline = document.querySelector('[data-brand-headline]');
  if (headline) headline.textContent = profile.brand.headline;

  const description = document.querySelector('[data-brand-description]');
  if (description) description.textContent = profile.brand.description;

  const heroBadges = document.querySelector('[data-hero-badges]');
  if (heroBadges) {
    heroBadges.innerHTML = '';
    profile.brand.heroBadges.forEach((text) => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = text;
      heroBadges.appendChild(badge);
    });
  }

  const leaderName = document.querySelector('[data-leader-name]');
  if (leaderName) leaderName.textContent = profile.leader.name;

  const leaderTitle = document.querySelector('[data-leader-title]');
  if (leaderTitle) leaderTitle.textContent = profile.leader.title;

  const leaderPhoto = document.querySelector('[data-leader-photo]');
  if (leaderPhoto) leaderPhoto.setAttribute('src', profile.leader.photo);

  const brandBadges = document.querySelector('[data-brand-badges]');
  if (brandBadges) {
    brandBadges.innerHTML = '';
    profile.brand.brandBadges.forEach((text) => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = text;
      brandBadges.appendChild(badge);
    });
  }

  const contactPhone = document.querySelector('[data-contact-phone]');
  if (contactPhone) contactPhone.textContent = profile.contact.phoneDisplay;

  const contactEmail = document.querySelector('[data-contact-email]');
  if (contactEmail) contactEmail.textContent = profile.contact.email;

  const contactWechat = document.querySelector('[data-contact-wechat]');
  if (contactWechat) contactWechat.textContent = profile.contact.wechat;

  const contactAddress = document.querySelector('[data-contact-address]');
  if (contactAddress) contactAddress.textContent = profile.contact.address;

  const emailLink = document.querySelector('[data-email-link]');
  if (emailLink) emailLink.setAttribute('href', `mailto:${profile.contact.email}`);

  const phoneLink = document.querySelector('[data-phone-link]');
  if (phoneLink) phoneLink.setAttribute('href', `tel:${profile.contact.phoneLink}`);
};

fetch('assets/data/profile.json')
  .then((response) => response.json())
  .then((profile) => applyProfile(profile))
  .catch(() => {
    // Keep static fallback if data file cannot load.
  });
