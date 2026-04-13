// PWA Update Notification Utility
export const setupServiceWorkerUpdate = () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      console.log('Service Worker controller changed - app updated');
      // Show update notification to user
      showUpdateNotification();
    });

    // Check for updates periodically (every hour)
    setInterval(() => {
      navigator.serviceWorker.ready.then(registration => {
        registration.update();
      });
    }, 60 * 60 * 1000);
  }
};

// Show update notification
const showUpdateNotification = () => {
  const notification = document.createElement('div');
  notification.id = 'pwa-update-notification';
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #00d4ff, #0099cc);
    color: #0f1419;
    padding: 16px 20px;
    border-radius: 4px;
    box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
    font-weight: 600;
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: 300px;
    animation: slideUp 0.3s ease;
  `;

  notification.innerHTML = `
    <span>🎉 New version available!</span>
    <button id="pwa-update-btn" style="
      background: #0f1419;
      color: #00d4ff;
      border: none;
      padding: 6px 12px;
      border-radius: 3px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.85rem;
    ">Update</button>
  `;

  document.body.appendChild(notification);

  // Add click handler for update button
  document.getElementById('pwa-update-btn').addEventListener('click', () => {
    notification.remove();
    window.location.reload();
  });

  // Auto-remove after 10 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 10000);
};

// Request notification permission
export const requestNotificationPermission = () => {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
};

// Check if app is online
export const isOnline = () => {
  return navigator.onLine;
};

// Add offline/online status listeners
export const setupOnlineStatusListeners = () => {
  window.addEventListener('online', () => {
    console.log('App is online');
    showStatusNotification('You are online', 'success');
  });

  window.addEventListener('offline', () => {
    console.log('App is offline');
    showStatusNotification('You are offline - some features may be limited', 'warning');
  });
};

// Show status notification
const showStatusNotification = (message, type = 'info') => {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 12px 20px;
    border-radius: 4px;
    z-index: 9998;
    font-size: 0.9rem;
    animation: slideDown 0.3s ease;
    ${type === 'success'
      ? 'background: #00d4ff; color: #0f1419;'
      : type === 'warning'
      ? 'background: #ff9500; color: #fff;'
      : 'background: #666; color: #fff;'
    }
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
};

// Add CSS animations to document
export const addPWAStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
};
