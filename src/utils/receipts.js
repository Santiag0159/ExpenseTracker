// Pide a Cloudinary una versión más chica de la imagen (menos peso en el celular)
export function getReceiptThumbnail(url, width = 200) {
  if (!url || !url.includes('/upload/')) {
    return url;
  }

  return url.replace('/upload/', `/upload/w_${width},q_auto,f_auto/`);
}