import { updateProfile } from '../services/profileUpdateService.js';
import { getAuthState, updateAuthState } from '../state/authState.js';
import showToast from '../ui/showToast.js';

const EMPTY_BIO_TEXT = 'No bio available.';

/**
 * Adds an edit form for the profile bio.
 *
 * The form is created once and shown or hidden with the `hidden` class.
 *
 * @param {Object} options
 * @param {HTMLElement} options.profileBio - Element the form is added to.
 * @param {HTMLElement} options.bioText - Element showing the bio.
 * @param {HTMLButtonElement} options.editBioBtn - Button that opens the form.
 *
 * @returns {void}
 */
export default function profileBioEditor({ profileBio, bioText, editBioBtn }) {
  bioText.textContent = getAuthState()?.bio || EMPTY_BIO_TEXT;

  const form = document.createElement('form');
  form.className = 'hidden';

  const textarea = document.createElement('textarea');
  textarea.className = 'input w-full';
  textarea.setAttribute('aria-label', 'Edit your profile bio');

  const saveBtn = document.createElement('button');
  saveBtn.type = 'submit';
  saveBtn.textContent = 'Save';
  saveBtn.className = 'btn-primary mt-2';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.textContent = 'Cancel';
  cancelBtn.className = 'btn-secondary mt-2 ml-2';

  form.append(textarea, saveBtn, cancelBtn);
  profileBio.appendChild(form);

  function setEditing(isEditing) {
    form.classList.toggle('hidden', !isEditing);
    bioText.classList.toggle('hidden', isEditing);
    editBioBtn.classList.toggle('hidden', isEditing);
    (isEditing ? textarea : editBioBtn).focus();
  }

  editBioBtn.addEventListener('click', () => {
    textarea.value = getAuthState()?.bio || '';
    setEditing(true);
  });

  cancelBtn.addEventListener('click', () => setEditing(false));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    saveBtn.disabled = true;

    try {
      const result = await updateProfile({ bio: textarea.value.trim() });
      const { bio } = result.data;

      updateAuthState({ bio });
      bioText.textContent = bio || EMPTY_BIO_TEXT;
      setEditing(false);
      showToast('Profile bio updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating profile bio:', error);
      showToast(error.message, 'error');
    } finally {
      saveBtn.disabled = false;
    }
  });
}
