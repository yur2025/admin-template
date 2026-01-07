import { post } from "@/api/apiClient";

export async function uploadImage(
  fileData: File | string,
  token: string | null | undefined
): Promise<any> {
  const formData = new FormData();

  if (typeof fileData === "string") {
    if (fileData.startsWith("data:")) {
      const res = await fetch(fileData);
      const blob = await res.blob();
      formData.append("file", blob, "image_from_base64.png");
    } else {
      return fileData; // Es una URL, no hacemos nada
    }
  } else {
    formData.append("file", fileData);
  }
  const tenandId = "b41e13c8-5a06-4f6d-bd5b-49c2059c8797";
  const bucketId = "044e2f2a-1fd4-4702-8260-365822ffd803";
  const endpoint = `/storage/${tenandId}/buckets/${bucketId}/images`;
  const response = await post(endpoint, token, formData);

  // if (!response.success) {
  //   const errorText = await response.text();
  //   throw new Error(`[${response.status}] Upload failed: ${errorText}`);
  // }
  console.log("Upload response:", response.data.url);
  return response.data.url;
}
