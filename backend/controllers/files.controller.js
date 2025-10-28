import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, CopyObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});


export const uploadFolder = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "No files provided" });
    }

    const folderName = req.body.folderName || "default-folder";
    const uploadedFiles = [];

    for (const file of req.files) {
      const relativePath = file.originalname;
      const s3Key = `${folderName}/${relativePath}`;

      const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: s3Key,
        Body: file.buffer,
        ContentType: file.mimetype,
      };

      const command = new PutObjectCommand(params);
      await s3Client.send(command);
      uploadedFiles.push(s3Key);
    }

    res.status(200).json({
      message: "Folder uploaded successfully",
      uploadedFiles,
    });
  } catch (error) {
    console.error("Error uploading folder:", error);
    res.status(500).json({ error: "Error uploading folder" });
  }
};

export const getFileFromS3 = async (req, res) => {
  try {
    const { id } = req.params;

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: id,
    });

    const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

    res.status(200).json({ url });
  } catch (error) {
    console.error("Error getting file:", error);
    res.status(500).json({ error: "Error retrieving file" });
  }
};



export const updateFileOrFolder = async (req, res) => {
  try {
    const { id } = req.params;
    const newName = req.body.newName;
    const file = req.file;

    if (newName) {
      const newKey = newName;

      await s3Client.send(
        new CopyObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          CopySource: `${process.env.AWS_BUCKET_NAME}/${id}`,
          Key: newKey,
        })
      );

      await s3Client.send(
        new DeleteObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: id,
        })
      );

      return res.status(200).json({ message: "File renamed successfully", newKey });
    }

    if (file) {
      // Replace file content
      const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: id,
        Body: file.buffer,
        ContentType: file.mimetype,
      };

      await s3Client.send(new PutObjectCommand(params));
      return res.status(200).json({ message: "File updated successfully" });
    }

    res.status(400).json({ error: "No file or rename provided" });
  } catch (error) {
    console.error("Error updating file:", error);
    res.status(500).json({ error: "Error updating file" });
  }
};



export const deleteFileOrFolder = async (req, res) => {
  try {
    const { id } = req.params;  
    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: id,
      })
    );
    res.status(200).json({ message: "File/Folder deleted successfully" });
    } catch (error) {
    console.error("Error deleting file/folder:", error);
    res.status(500).json({ error: "Error deleting file/folder" });
  }
};
