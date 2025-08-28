import AWS from "aws-sdk";

export async function deleteImagesOnAmazon(list: [string]) {
  if (!Array.isArray(list)) return;
  const s3 = new AWS.S3();
  for (const imageUrl of list) {
    if (typeof imageUrl === "string" && imageUrl.includes("s3.amazonaws.com")) {
      try {
        // Parse bucket and key from the S3 URL
        // Example: https://bucket-name.s3.amazonaws.com/path/to/image.jpg
        const url = new URL(imageUrl);
        const bucket = url.hostname.split(".s3")[0];
        const key = decodeURIComponent(url.pathname).replace(/^\//, "");

        await s3
          .deleteObject({
            Bucket: bucket,
            Key: key,
          })
          .promise();
      } catch (err) {
        // Log error but continue with deletion
        console.error("Failed to delete image from S3:", err);
      }
    }
  }
}
