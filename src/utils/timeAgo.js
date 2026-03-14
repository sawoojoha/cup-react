export function timeAgo(uploadedTime) {
  const now = new Date();
  const uploadedDate = new Date(uploadedTime);

  const seconds = Math.floor((now - uploadedDate) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "방금 전";
  if (minutes < 60) return "방금 전";
  if (hours < 24) return `${hours}시간 전`;
  return `${days}일 전`;
}