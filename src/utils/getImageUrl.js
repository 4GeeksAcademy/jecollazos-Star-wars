const CLOUD_NAME = "drnsgjgvm";

export const getImageUrl = (type, uid) => {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_400/starwars/${type}/${uid}.jpg`;
};
