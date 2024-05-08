const currentUser = {
  username: 'admin',
}

const data = {
  user: currentUser.username,
  lastVisited: new Date(),
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    navigator.sendBeacon('/api/analytics', data)
  }
})
