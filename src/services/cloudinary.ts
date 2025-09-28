// src/services/cloudinary.ts
import { config } from '../config';

export const uploadImageToCloudinary = async (
  imageUri: string,
): Promise<string> => {
  const formData = new FormData();
  formData.append('file', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'upload.jpg',
  } as any);
  formData.append('upload_preset', config.cloudinary.uploadPreset);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudinary.cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    const data = await response.json();

    if (data.secure_url) {
      return data.secure_url;
    } else {
      throw new Error('이미지 업로드 실패');
    }
  } catch (error) {
    console.error('Cloudinary 업로드 에러:', error);
    throw error;
  }
};

// 사용 예시
/*
import { launchImageLibrary } from 'react-native-image-picker';

const handleImageUpload = () => {
  launchImageLibrary({ mediaType: 'photo' }, async (response) => {
    if (response.assets && response.assets[0]) {
      try {
        const imageUrl = await uploadImageToCloudinary(response.assets[0].uri!);
        console.log('업로드된 이미지 URL:', imageUrl);
      } catch (error) {
        Alert.alert('오류', '이미지 업로드에 실패했습니다.');
      }
    }
  });
};
*/
