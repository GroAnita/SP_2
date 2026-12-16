import { updateProfile } from '../services/profileUpdateService.js';
import { updateAuthState } from '../state/authState.js';
import showToast from '../ui/showToast.js';

/**
 * Adds an edit form for the profile avatar.
 *
 * The form is created once and shown or hidden with the `hidden` class.
 *
 * @param {Object} options
 * @param {HTMLElement} options.avatarWrapper - Element the form is added to.
 * @param {HTMLImageElement} options.profileImage - Avatar image.
 * @param {HTMLButtonElement} options.editAvatarBtn - Button that opens the form.
 *
 * @returns {void}
 */
export default function profileAvatarEditor({
  avatarWrapper,
  profileImage,
  editAvatarBtn,
}) {
  let currentUrl = profileImage.getAttribute('src');

  const form = document.createElement('form');
  form.className = 'hidden';

  const input = document.createElement('input');
  input.type = 'url';
  input.required = true;
  input.placeholder = 'Enter new avatar URL';
  input.className = 'input w-full mt-2';
  input.setAttribute('aria-label', 'Edit your profile avatar URL');

  const saveBtn = document.createElement('button');
  saveBtn.type = 'submit';
  saveBtn.textContent = 'Save';
  saveBtn.className = 'btn-primary mt-2';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.textContent = 'Cancel';
  cancelBtn.className = 'btn-secondary mt-2 ml-2';

  form.append(input, saveBtn, cancelBtn);
  avatarWrapper.appendChild(form);

  function setEditing(isEditing) {
    form.classList.toggle('hidden', !isEditing);
    editAvatarBtn.classList.toggle('hidden', isEditing);
    (isEditing ? input : editAvatarBtn).focus();
  }

  editAvatarBtn.addEventListener('click', () => {
    input.value = currentUrl.startsWith('http') ? currentUrl : '';
    setEditing(true);
  });

  cancelBtn.addEventListener('click', () => setEditing(false));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    saveBtn.disabled = true;

    try {
      const result = await updateProfile({
        avatar: { url: input.value.trim() },
      });
      const { avatar } = result.data;

      updateAuthState({ avatar });
      currentUrl = avatar.url;
      profileImage.src = avatar.url;
      setEditing(false);
      showToast('Profile avatar updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating profile avatar:', error);
      showToast(error.message, 'error');
    } finally {
      saveBtn.disabled = false;
    }
  });
}
