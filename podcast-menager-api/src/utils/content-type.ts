export enum ContentType {
  // Application
  JSON = "application/json",
  JSON_UTF8 = "application/json; charset=utf-8",
  XML = "application/xml",
  PDF = "application/pdf",
  ZIP = "application/zip",
  FORM_URLENCODED = "application/x-www-form-urlencoded",
  OCTET_STREAM = "application/octet-stream",

  // Multipart (uploads)
  MULTIPART_FORM_DATA = "multipart/form-data",

  // Text
  TEXT = "text/plain",
  HTML = "text/html",
  CSS = "text/css",
  CSV = "text/csv",
  JAVASCRIPT = "text/javascript",

  // Images
  JPEG = "image/jpeg",
  PNG = "image/png",
  GIF = "image/gif",
  SVG = "image/svg+xml",
  WEBP = "image/webp",
  ICO = "image/x-icon",

  // Audio
  MP3 = "audio/mpeg",
  WAV = "audio/wav",
  OGG_AUDIO = "audio/ogg",

  // Video
  MP4 = "video/mp4",
  WEBM = "video/webm",
  OGG_VIDEO = "video/ogg"
}