import { ApiResponse, User } from "../types";

const REGISTER_URL = "https://52ve8mm1q0ra.share.zrok.io/register";
const RECOGNIZE_URL = "https://52ve8mm1q0ra.share.zrok.io/recognize";

export class FacialRecognitionAPI {
  static async registerFace(
    cuil: string,
    imageUri: string
  ): Promise<ApiResponse<User>> {
    try {
      // Convert image URI to blob
      const response = await fetch(imageUri);
      const blob = await response.blob();

      // Create FormData
      const formData = new FormData();
      formData.append("cuil", cuil);
      formData.append("image", blob, "face.jpg");

      const apiResponse = await fetch(REGISTER_URL, {
        method: "POST",
        headers: {
          skip_zrok_interstitial: "true",
        },
        body: formData,
      });

      const data = await apiResponse.json();

      if (apiResponse.ok) {
        return { success: true, data };
      } else {
        return { success: false, error: data.message || "Registration failed" };
      }
    } catch (error) {
      return { success: false, error: "Network error" };
    }
  }

  static async recognizeFace(imageUri: string): Promise<ApiResponse<User>> {
    try {
      // Convert image URI to blob
      const response = await fetch(imageUri);
      const blob = await response.blob();

      // Create FormData
      const formData = new FormData();
      formData.append("image", blob, "face.jpg");

      const apiResponse = await fetch(RECOGNIZE_URL, {
        method: "POST",
        headers: {
          skip_zrok_interstitial: "true",
        },
        body: formData,
      });

      const data = await apiResponse.json();

      if (apiResponse.ok) {
        return { success: true, data };
      } else {
        return {
          success: false,
          error: data.message || "Recognition failed",
        };
      }
    } catch (error) {
      return { success: false, error: "Network error" };
    }
  }
}
