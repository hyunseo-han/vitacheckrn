import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import axios from '../lib/axios'; // axios 인스턴스 경로에 맞게 수정
import AsyncStorage from '@react-native-async-storage/async-storage';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Props = {
  onLoginSuccess?: () => Promise<void>;
};

const LoginScreen = ({ onLoginSuccess }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  const handleLogin = async () => {
    if (loading) return;

    if (!email || !password) {
      Alert.alert('입력 오류', '이메일과 비밀번호를 모두 입력해주세요.');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        '/api/v1/auth/login',
        { email, password },
        { withCredentials: true },
      );

      console.log('로그인 응답 데이터:', response.data);
      const token =
        response.data?.result?.accessToken ?? response.data?.accessToken;

      if (!token) {
        Alert.alert('로그인 실패', '로그인에 실패했습니다. 다시 시도해주세요.');
        return;
      }

      // 1) 토큰 저장 (React Native에서는 AsyncStorage 사용)
      await AsyncStorage.setItem('accessToken', token);

      // 2) 푸시 연동 (선택사항)
      if (onLoginSuccess) {
        try {
          await onLoginSuccess();
        } catch (e) {
          console.warn('[push] onLoginSuccess failed:', e);
        }
      }

      // 3) 메인 화면으로 이동
      navigation.replace('Main'); // 또는 navigation.navigate('Main')
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        '이메일 또는 비밀번호가 잘못되었습니다.';
      Alert.alert('로그인 실패', errorMessage);
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    // 로그인 화면을 스택에서 제거하고 메인으로 이동
    navigation.replace('Main');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>로그인</Text>
      </View>

      <View style={styles.main}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>이메일</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="이메일 주소를 입력해주세요."
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            style={styles.input}
            placeholderTextColor="#AAAAAA"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>비밀번호</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="비밀번호를 입력해주세요."
              secureTextEntry={!showPassword}
              autoComplete="current-password"
              style={styles.passwordInput}
              placeholderTextColor="#AAAAAA"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(prev => !prev)}
              style={styles.eyeButton}
            >
              <Text style={styles.eyeText}>
                {showPassword ? '눈 가림' : '눈 뜸'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading || !email || !password}
          style={[
            styles.loginButton,
            (loading || !email || !password) && styles.loginButtonDisabled,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.loginButtonText}>로그인</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  backButtonText: {
    fontSize: 24,
    color: '#000',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  main: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputContainer: {
    marginBottom: 32,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#D9D9D9',
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#6B6B6B',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#D9D9D9',
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#6B6B6B',
  },
  eyeButton: {
    padding: 8,
  },
  eyeText: {
    fontSize: 18,
  },
  loginButton: {
    height: 68,
    backgroundColor: '#FFEB9D',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  loginButtonDisabled: {
    opacity: 0.5,
  },
  loginButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
});

export default LoginScreen;
