import RegisterUserForm from '../components/registerUserForm';

/**
 * Creates the register page view.
 *
 * Renders the `RegisterUserForm` component
 * inside a responsive page container.
 *
 * Used as a route/view in the SPA router.
 *
 * @function RegisterView
 *
 * @returns {HTMLDivElement}
 * Fully constructed register page container.
 *
 * @example
 * const view = RegisterView();
 * app.appendChild(view);
 */
export default function RegisterView() {
  const container = document.createElement('div');
  container.className = 'w-full mx-auto p-4';

  const form = RegisterUserForm();
  container.appendChild(form);
  return container;
}
