require("dotenv").config({path: require("path").resolve(__dirname, "../../.env")});

const Minio = require("minio");

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || "127.0.0.1",
  port: Number(process.env.MINIO_PORT || 9000),
  useSSL: false,
  accessKey: process.env.MINIO_ROOT_USER,
  secretKey: process.env.MINIO_ROOT_PASSWORD,
});

const bucketName = "uploads";

async function connectMinio() {
  const exists = await minioClient.bucketExists(bucketName);

  if (!exists) {
    await minioClient.makeBucket(bucketName);
  }

  console.log("Connected to MinIO. Bucket:", bucketName);
}

module.exports = { minioClient, bucketName, connectMinio };
minioClient.bucketExists("uploads")
  .then((exists) => {
    console.log("Kết nối MinIO thành công!");
    console.log("Bucket uploads đã tồn tại:", exists);
  })
  .catch((err) => {
    console.error("Kết nối MinIO thất bại:", err.message);
  });