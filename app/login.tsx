import React, { useRef, useState } from "react";
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    KeyboardAvoidingView, Platform, ScrollView, Animated, Image, Alert
} from "react-native";
import LottieView from 'lottie-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import tw from 'twrnc';
import axios from 'axios';
import { useDispatch } from "react-redux";
import { Actions } from "@/utils/redux-store";
import { router } from "expo-router";
import {BASE_URL} from "../api/base";

interface LoginResponse {
    access_token: string;
    token_type: string;
    user_id: number;
    school_id: number;
}

const Login = () => {
    const animation = useRef<LottieView>(null);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;

    const dispatch = useDispatch();

    React.useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
        ]).start();
    }, []);

    // Email validation
    const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // Login handler
    const handleLogin = async () => {
        const newErrors: { email?: string; password?: string } = {};
        let valid = true;

        if (!email) {
            newErrors.email = "Email is required";
            valid = false;
        } else if (!validateEmail(email)) {
            newErrors.email = "Please enter a valid email";
            valid = false;
        }

        if (!password) {
            newErrors.password = "Password is required";
            valid = false;
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
            valid = false;
        }

        setErrors(newErrors);

        if (!valid) return;

        setIsLoading(true);

        try {
            const response = await axios.post<LoginResponse>(
                `${BASE_URL}/auth/login`,
                { email, password },
                { headers: { "Content-Type": "application/json" } }
            );

            const data = response.data;

            if (data.access_token && data.token_type) {
                dispatch(Actions.setAuth(true));
                await AsyncStorage.setItem("access_token", data.access_token);
                await AsyncStorage.setItem("user_id", data.user_id.toString());
                await AsyncStorage.setItem("school_id",data.school_id.toString());
                router.push({pathname:"/(tabs)",params:{school_id:data.school_id}});
            } else {
                Alert.alert("Login Failed", "Invalid response from server.");
            }
        } catch (err: any) {
            console.log(err);
            if (err.response?.data?.detail) {
                Alert.alert("Login Failed", err.response.data.detail);
            } else {
                Alert.alert("Login Failed", "Please check your credentials.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <View style={styles.animationContainer}>
                    <LottieView
                        source={require('../assets/animations/Login.json')}
                        ref={animation}
                        autoPlay
                        loop
                        style={styles.animation}
                    />
                </View>

                <Animated.View style={[styles.formContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                    <Image source={require('../assets/images/icon.png')} style={tw`w-32 h-10 mb-5 mx-auto`} />
                    <Text style={styles.title}>Welcome Back</Text>
                    <Text style={styles.subtitle}>Sign in to continue</Text>

                    {/* Email */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={[styles.input, errors.email ? styles.inputError : null]}
                            placeholder="Enter your email"
                            placeholderTextColor="#999"
                            value={email}
                            onChangeText={text => {
                                setEmail(text);
                                if (errors.email) setErrors({ ...errors, email: "" });
                            }}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
                    </View>

                    {/* Password */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={[styles.input, errors.password ? styles.inputError : null]}
                            placeholder="Enter your password"
                            placeholderTextColor="#999"
                            value={password}
                            onChangeText={text => {
                                setPassword(text);
                                if (errors.password) setErrors({ ...errors, password: "" });
                            }}
                            secureTextEntry
                            autoCapitalize="none"
                        />
                        {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
                    </View>

                    <TouchableOpacity style={styles.forgotPassword}>
                        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                        onPress={handleLogin}
                        disabled={isLoading}
                    >
                        <Text style={styles.loginButtonText}>{isLoading ? "Signing in..." : "Login"}</Text>
                    </TouchableOpacity>
                </Animated.View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "white" },
    scrollContent: { flexGrow: 1, justifyContent: "center", paddingVertical: 20 },
    animationContainer: { alignItems: "center", marginBottom: 20 },
    animation: { width: 250, height: 250 },
    formContainer: { paddingHorizontal: 30 },
    title: { fontSize: 32, fontWeight: "bold", color: "#333", marginBottom: 8, textAlign: "center" },
    subtitle: { fontSize: 16, color: "#666", marginBottom: 30, textAlign: "center" },
    inputContainer: { marginBottom: 20 },
    label: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 8 },
    input: { backgroundColor: "#fff", borderRadius: 12, padding: 15, fontSize: 16, borderWidth: 1, borderColor: "#e0e0e0", color: "#333" },
    inputError: { borderColor: "#ff4444" },
    errorText: { color: "#ff4444", fontSize: 12, marginTop: 5 },
    forgotPassword: { alignSelf: "flex-end", marginBottom: 20 },
    forgotPasswordText: { color: "#4a90e2", fontSize: 14, fontWeight: "600" },
    loginButton: { backgroundColor: "#4a90e2", borderRadius: 12, padding: 16, alignItems: "center", marginBottom: 20, shadowColor: "#4a90e2", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
    loginButtonDisabled: { backgroundColor: "#a0c4e8" },
    loginButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default Login;
