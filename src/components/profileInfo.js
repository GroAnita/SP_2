import setupAvatarEditor from '../utils/profileAvatarEditor.js';
import setupBioEditor from '../utils/profileBioEditor.js';

/**
 * Creates the profile information section:
 * avatar, user details and bio.
 *
 * @param {Object} user - Authenticated user.
 * @returns {HTMLElement} Profile information section.
 */
export default function ProfileInfo(user) {
  const section = document.createElement('section');
  section.className = 'profile-hero';
  section.setAttribute('aria-labelledby', 'profile-info-heading');

  const heading = document.createElement('h2');
  heading.id = 'profile-info-heading';
  heading.className = 'sr-only';
  heading.textContent = 'Profile Information';

  const pattern = document.createElement('div');
  pattern.className = 'profile-hero-pattern';

  section.append(
    heading,
    pattern,
    createAvatar(user),
    createDetails(user),
    createBio()
  );
  return section;
}

function createEditButton(label, positionClass) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `btn-edit ${positionClass}`;
  button.innerHTML = '<i class="fa-solid fa-pen" aria-hidden="true"></i>';
  button.setAttribute('aria-label', label);
  return button;
}

function createAvatar(user) {
  const wrapper = document.createElement('div');
  wrapper.className = 'relative';

  const image = document.createElement('img');
  image.src =
    user?.avatar?.url || `${import.meta.env.BASE_URL}images/lemonmascot-1.png`;
  image.alt = 'Profile Picture';
  image.className =
    'w-32 h-32 rounded-full object-cover border-2 border-primary';

  const editButton = createEditButton(
    'Edit Profile Avatar',
    'bottom-0 right-0'
  );

  wrapper.append(image, editButton);
  setupAvatarEditor({
    avatarWrapper: wrapper,
    profileImage: image,
    editAvatarBtn: editButton,
  });
  return wrapper;
}

function createDetails(user) {
  const details = document.createElement('section');
  details.className = 'profile-panel';

  const heading = document.createElement('h2');
  heading.className = 'text-2xl font-poppins font-semibold mb-2';
  heading.textContent = 'Your Information';
  details.appendChild(heading);

  const rows = {
    Name: user?.name,
    Email: user?.email,
    Address: user?.address,
    Phone: user?.phone,
  };

  Object.entries(rows).forEach(([label, value]) => {
    const row = document.createElement('p');
    const name = document.createElement('strong');
    name.textContent = `${label}:`;
    row.append(name, ` ${value || 'Unknown'}`);
    details.appendChild(row);
  });

  return details;
}

function createBio() {
  const wrapper = document.createElement('div');
  wrapper.className = 'profile-panel';

  const text = document.createElement('p');
  const editButton = createEditButton('Edit Profile Bio', 'top-0 right-0');

  wrapper.append(text, editButton);
  setupBioEditor({
    profileBio: wrapper,
    bioText: text,
    editBioBtn: editButton,
  });
  return wrapper;
}
