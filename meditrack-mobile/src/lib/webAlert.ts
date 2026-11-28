import { Alert, Platform } from 'react-native';

if (Platform.OS === 'web' && typeof document !== 'undefined' && !('__MEDITRACK_E2E__' in window)) {
  let nextAlertId = 0;

  Alert.alert = (title, message, buttons) => {
    const actions = buttons?.length ? buttons : [{ text: 'OK' }];
    const overlay = document.createElement('div');
    const dialog = document.createElement('div');
    const heading = document.createElement('h2');
    const content = document.createElement('p');
    const actionsContainer = document.createElement('div');
    const headingId = `meditrack-alert-title-${nextAlertId++}`;

    overlay.setAttribute('data-meditrack-alert', '');
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '2147483647',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    });

    dialog.setAttribute('role', 'alertdialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', headingId);
    Object.assign(dialog.style, {
      boxSizing: 'border-box',
      width: '100%',
      maxWidth: '440px',
      padding: '24px',
      borderRadius: '20px',
      backgroundColor: '#FFFFFF',
      color: '#0F172A',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)',
    });

    heading.id = headingId;
    heading.textContent = title ?? '';
    Object.assign(heading.style, {
      margin: '0 0 10px',
      fontSize: '20px',
      fontWeight: '700',
    });

    content.textContent = message ?? '';
    Object.assign(content.style, {
      margin: '0',
      color: '#334155',
      fontSize: '16px',
      lineHeight: '1.5',
      whiteSpace: 'pre-wrap',
    });

    Object.assign(actionsContainer.style, {
      display: 'flex',
      flexDirection: actions.length > 2 ? 'column' : 'row',
      justifyContent: 'flex-end',
      gap: '10px',
      marginTop: '22px',
    });

    const finish = (action: (typeof actions)[number]) => {
      overlay.remove();
      action.onPress?.();
    };

    for (const action of actions) {
      const button = document.createElement('button');
      const isCancel = action.style === 'cancel';
      const isDestructive = action.style === 'destructive';

      button.type = 'button';
      button.textContent = action.text || 'OK';
      Object.assign(button.style, {
        flex: actions.length === 2 ? '1' : undefined,
        minHeight: '44px',
        border: '0',
        borderRadius: '12px',
        padding: '11px 16px',
        backgroundColor: isCancel ? '#E2E8F0' : isDestructive ? '#DC2626' : '#0F766E',
        color: isCancel ? '#0F172A' : '#FFFFFF',
        font: 'inherit',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
      });
      button.addEventListener('click', () => finish(action));
      actionsContainer.appendChild(button);
    }

    overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const cancel = actions.find((action) => action.style === 'cancel');
        if (cancel) {
          event.preventDefault();
          finish(cancel);
        }
      }
    });

    dialog.append(heading, content, actionsContainer);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    actionsContainer.querySelector('button')?.focus();
  };
}
