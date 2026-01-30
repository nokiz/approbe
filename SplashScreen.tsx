import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.3)).current;
    const logoRotate = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Logo entrance animation
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.timing(logoRotate, {
                toValue: 1,
                duration: 1200,
                useNativeDriver: true,
            }),
        ]).start();

        // Continuous pulse animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.05,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const rotation = logoRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#5B21B6', '#7C3AED', '#A78BFA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                {/* Animated background circles */}
                <View style={styles.backgroundCircles}>
                    <Animated.View
                        style={[
                            styles.circle,
                            styles.circle1,
                            {
                                opacity: fadeAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0, 0.1],
                                }),
                            },
                        ]}
                    />
                    <Animated.View
                        style={[
                            styles.circle,
                            styles.circle2,
                            {
                                opacity: fadeAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0, 0.15],
                                }),
                            },
                        ]}
                    />
                </View>

                {/* Main content */}
                <Animated.View
                    style={[
                        styles.content,
                        {
                            opacity: fadeAnim,
                            transform: [
                                { scale: Animated.multiply(scaleAnim, pulseAnim) },
                                { rotate: rotation },
                            ],
                        },
                    ]}
                >
                    {/* Logo Icon - Checkmark in Circle */}
                    <View style={styles.logoContainer}>
                        <View style={styles.logoCircle}>
                            <View style={styles.checkmark}>
                                <View style={styles.checkmarkStem} />
                                <View style={styles.checkmarkKick} />
                            </View>
                        </View>
                    </View>
                </Animated.View>

                {/* App Name */}
                <Animated.View
                    style={[
                        styles.textContainer,
                        {
                            opacity: fadeAnim,
                            transform: [
                                {
                                    translateY: fadeAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [50, 0],
                                    }),
                                },
                            ],
                        },
                    ]}
                >
                    <Text style={styles.appName}>approbe</Text>
                    <View style={styles.taglineContainer}>
                        <Animated.View
                            style={[
                                styles.taglineDot,
                                {
                                    opacity: pulseAnim.interpolate({
                                        inputRange: [1, 1.05],
                                        outputRange: [0.5, 1],
                                    }),
                                },
                            ]}
                        />
                        <Text style={styles.tagline}>Verify with Confidence</Text>
                    </View>
                </Animated.View>

                {/* Loading indicator */}
                <Animated.View
                    style={[
                        styles.loadingContainer,
                        {
                            opacity: fadeAnim,
                        },
                    ]}
                >
                    <View style={styles.loadingBar}>
                        <Animated.View
                            style={[
                                styles.loadingProgress,
                                {
                                    width: fadeAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0%', '100%'],
                                    }),
                                },
                            ]}
                        />
                    </View>
                </Animated.View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backgroundCircles: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    circle: {
        position: 'absolute',
        borderRadius: 9999,
        backgroundColor: '#FFFFFF',
    },
    circle1: {
        width: width * 1.5,
        height: width * 1.5,
        top: -width * 0.5,
        right: -width * 0.3,
    },
    circle2: {
        width: width * 1.2,
        height: width * 1.2,
        bottom: -width * 0.4,
        left: -width * 0.4,
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        marginBottom: 40,
    },
    logoCircle: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 4,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    checkmark: {
        width: 70,
        height: 70,
        position: 'relative',
    },
    checkmarkStem: {
        position: 'absolute',
        width: 8,
        height: 50,
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        bottom: 10,
        left: 35,
        transform: [{ rotate: '45deg' }],
    },
    checkmarkKick: {
        position: 'absolute',
        width: 8,
        height: 25,
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        bottom: 10,
        left: 15,
        transform: [{ rotate: '-45deg' }],
    },
    textContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    appName: {
        fontSize: 56,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: -2,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 10,
    },
    taglineContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
    },
    taglineDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#E9D5FF',
        marginRight: 8,
    },
    tagline: {
        fontSize: 16,
        color: '#E9D5FF',
        letterSpacing: 2,
        fontWeight: '500',
        textTransform: 'uppercase',
    },
    loadingContainer: {
        position: 'absolute',
        bottom: 80,
        width: width * 0.6,
    },
    loadingBar: {
        height: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 2,
        overflow: 'hidden',
    },
    loadingProgress: {
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
    },
});
