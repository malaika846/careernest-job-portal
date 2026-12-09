import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFonts } from 'expo-font';
import CareerScreens from './CareerScreens';
import {
  createUserWithEmailAndPassword,
  inMemoryPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as updateAuthProfile,
} from 'firebase/auth';
import { auth, deviceAuthPersistence } from './firebase';
import {
  loadApplications,
  loadSavedJobs,
  loadUserProfile,
  saveApplication,
  saveJobState,
  saveUserProfile,
} from './firebaseData';

const colors = {
  primary: '#0F2547',
  onPrimary: '#FFFFFF',
  primaryContainer: '#D7E2FF',
  secondary: '#1D4ED8',
  secondaryContainer: '#DBEAFE',
  background: '#F7F9FB',
  white: '#FFFFFF',
  low: '#F1F5F9',
  text: '#0F2547',
  muted: '#475569',
  outline: '#64748B',
  border: '#CBD5E1',
};

const createEmptyProfile = (user) => ({
  name: user && user.displayName ? user.displayName : '',
  email: user && user.email ? user.email : '',
  university: '',
  skills: [],
  education: [],
  experience: [],
});

function firebaseErrorMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'An account already exists for this email. Sign in instead.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/operation-not-allowed': 'Enable Email/Password sign-in in Firebase Authentication settings.',
    'auth/weak-password': 'Choose a stronger password with at least 6 characters.',
    'auth/network-request-failed': 'Network request failed. Check your internet connection and try again.',
    'permission-denied': 'Firestore denied this request. Deploy the supplied Firestore rules and check the collection permissions.',
  };
  return messages[error.code] || error.message || 'An unexpected Firebase error occurred.';
}

function Brand({ onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.brand} accessibilityRole="button" accessibilityLabel="CareerNest home">
      <View style={styles.logo}><Text style={styles.logoMark}>✣</Text></View>
      <Text style={styles.brandName}>CareerNest</Text>
    </Pressable>
  );
}

function FormField({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, rightElement }) {
  return (
    <View style={styles.fieldGroup}>
      <View style={styles.fieldHeading}>
        <Text style={styles.label}>{label}</Text>
        {rightElement}
      </View>
      <View style={styles.inputWrap}>
        <TextInput
          accessibilityLabel={label}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.outline}
          secureTextEntry={secureTextEntry}
          style={styles.input}
          value={value}
        />
      </View>
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState('Home');
  const [authUser, setAuthUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [accountDataReady, setAccountDataReady] = useState(true);
  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(createEmptyProfile(null));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState('Student');
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setAuthUser(user);
        setAuthReady(true);
        setAccountDataReady(!user);
      },
      (error) => {
        setAuthReady(true);
        Alert.alert('Authentication error', firebaseErrorMessage(error));
      },
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authUser) {
      setSavedJobs([]);
      setApplications([]);
      setProfile(createEmptyProfile(null));
      setAccountDataReady(true);
      return undefined;
    }

    let active = true;
    setAccountDataReady(false);
    Promise.all([
      loadUserProfile(authUser.uid, authUser),
      loadSavedJobs(authUser.uid),
      loadApplications(authUser.uid),
    ]).then(([loadedProfile, loadedSavedJobs, loadedApplications]) => {
      if (!active) return;
      setProfile(loadedProfile);
      setSavedJobs(loadedSavedJobs);
      setApplications(loadedApplications);
      setAccountDataReady(true);
    }).catch((error) => {
      if (active) {
        setAccountDataReady(true);
        Alert.alert('Account data could not load', firebaseErrorMessage(error));
      }
    });

    return () => {
      active = false;
    };
  }, [authUser]);

  const [fontsLoaded] = useFonts({
    Inter_400Regular: require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    Inter_500Medium: require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    Inter_600SemiBold: require('@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'),
    InterTight_600SemiBold: require('@expo-google-fonts/inter-tight/InterTight_600SemiBold.ttf'),
    InterTight_700Bold: require('@expo-google-fonts/inter-tight/InterTight_700Bold.ttf'),
    RedHatMono_500Medium: require('@expo-google-fonts/red-hat-mono/RedHatMono_500Medium.ttf'),
  });

  if (!fontsLoaded || !authReady || !accountDataReady) {
    return <View style={styles.loading}><Text style={styles.brandName}>CareerNest</Text></View>;
  }

  const submit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', screen === 'signup'
        ? 'Enter your name, email address, and password to continue.'
        : 'Enter your email address and password to continue.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Invalid email', 'Enter a valid email address.');
      return;
    }
    if (screen === 'signup') {
      if (!name.trim()) {
        Alert.alert('Missing details', 'Enter your full name to continue.');
        return;
      }
      if (password.length < 8 || !/[A-Z]/.test(password) || !/\d/.test(password)) {
        Alert.alert('Password requirements', 'Use at least 8 characters, including one uppercase letter and one number.');
        return;
      }
      try {
        await setPersistence(auth, keepSignedIn ? deviceAuthPersistence : inMemoryPersistence);
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateAuthProfile(credential.user, { displayName: name.trim() });
        const newProfile = {
          name: name.trim(),
          email: credential.user.email || email.trim(),
          university: '',
          skills: [],
          education: [],
          experience: [],
          accountType,
        };
        setProfile(newProfile);
        setScreen('Home');
        try {
          await saveUserProfile(credential.user.uid, newProfile);
        } catch (error) {
          Alert.alert('Profile sync failed', firebaseErrorMessage(error));
        }
      } catch (error) {
        Alert.alert('Account creation failed', firebaseErrorMessage(error));
      }
      return;
    }
    try {
      await setPersistence(auth, keepSignedIn ? deviceAuthPersistence : inMemoryPersistence);
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setScreen('Home');
    } catch (error) {
      Alert.alert('Sign in failed', firebaseErrorMessage(error));
    }
  };

  const isSignup = screen === 'signup';

  if (!['login', 'signup'].includes(screen)) {
    const toggleSaved = async (jobId) => {
      if (!authUser) {
        Alert.alert('Sign in required', 'Sign in to save jobs to your account.', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign in', onPress: () => setScreen('login') },
        ]);
        return;
      }
      const isSaved = !savedJobs.includes(jobId);
      try {
        await saveJobState(authUser.uid, jobId, isSaved);
        setSavedJobs((current) => isSaved
          ? [...new Set([...current, jobId])]
          : current.filter((savedJobId) => savedJobId !== jobId));
      } catch (error) {
        Alert.alert('Could not update saved jobs', firebaseErrorMessage(error));
      }
    };
    const addApplication = async (application) => {
      if (!authUser) {
        Alert.alert('Sign in required', 'Sign in before submitting an application.', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign in', onPress: () => setScreen('login') },
        ]);
        return false;
      }
      try {
        await saveApplication(authUser.uid, application);
        setApplications((current) => [application, ...current]);
        return true;
      } catch (error) {
        Alert.alert('Application could not be saved', firebaseErrorMessage(error));
        return false;
      }
    };
    const updateUserProfile = async (updater) => {
      const updatedProfile = typeof updater === 'function' ? updater(profile) : updater;
      if (!authUser) {
        Alert.alert('Sign in required', 'Sign in to save profile changes to your account.', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign in', onPress: () => setScreen('login') },
        ]);
        return false;
      }
      try {
        await saveUserProfile(authUser.uid, updatedProfile);
        if (updatedProfile.name !== authUser.displayName) {
          await updateAuthProfile(authUser, { displayName: updatedProfile.name });
        }
        setProfile(updatedProfile);
        return true;
      } catch (error) {
        Alert.alert('Profile could not be saved', firebaseErrorMessage(error));
        return false;
      }
    };
    const logout = async () => {
      try {
        await signOut(auth);
        setScreen('login');
      } catch (error) {
        Alert.alert('Could not log out', firebaseErrorMessage(error));
      }
    };

    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
        <CareerScreens
          screen={screen}
          navigate={setScreen}
          authUser={authUser}
          savedJobs={savedJobs}
          toggleSaved={toggleSaved}
          profile={profile}
          updateProfile={updateUserProfile}
          applications={applications}
          addApplication={addApplication}
          onLogout={logout}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.header}>
        <Brand onPress={() => setScreen('Home')} />
        <Pressable
          accessibilityRole="button"
          onPress={() => isSignup ? setScreen('login') : setScreen('Home')}
          style={styles.backLink}
        >
          {isSignup
            ? <Text style={styles.backText}>Already have an account? <Text style={styles.inlineLink}>Sign In</Text></Text>
            : <><Text style={styles.backArrow}>‹</Text><Text style={styles.backText}>Back to Home</Text></>}
        </Pressable>
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.loginCard}>
            <View style={styles.brandPanel}>
              <View style={styles.welcomePill}>
                <Text style={styles.welcomeText}>{isSignup ? 'Join 120k+ Members' : 'Welcome Back'}</Text>
              </View>
              <Text style={styles.panelTitle}>
                {isSignup ? 'Start your next chapter with CareerNest.' : 'Pick up your job search right where you left off.'}
              </Text>
              <Text style={styles.panelCopy}>
                {isSignup
                  ? 'Whether you are a student hunting for your first internship or a recruiter hiring top grads, set up your workspace in seconds.'
                  : 'Track pending applications, review recruiter messages, and apply to verified internships with one profile.'}
              </Text>
              {isSignup ? (
                <View style={styles.signupCallout}>
                  <Text style={styles.signupCalloutIcon}>✦</Text>
                  <Text style={styles.signupCalloutText}>Verified .edu accounts unlock instant recruiter priority badges.</Text>
                </View>
              ) : (
                <>
                  <View style={styles.panelDivider} />
                  <View style={styles.benefitRow}>
                    <Text style={styles.check}>✓</Text>
                    <Text style={styles.benefitText}>Real-time application stage updates</Text>
                  </View>
                  <View style={styles.benefitRow}>
                    <Text style={styles.check}>✓</Text>
                    <Text style={styles.benefitText}>One-click resume &amp; portfolio attach</Text>
                  </View>
                </>
              )}
            </View>

            <View style={styles.formPanel}>
              <View style={styles.formIntro}>
                <Text style={styles.formTitle}>{isSignup ? 'Create your account' : 'Sign in to CareerNest'}</Text>
                <Text style={styles.formSubtitle}>
                  {isSignup ? 'Select your account type and enter your details.' : 'Enter your university or personal credentials below.'}
                </Text>
              </View>

              {isSignup ? (
                <View style={styles.accountTypeGroup}>
                  <Text style={styles.label}>Account type</Text>
                  <View style={styles.accountTypeRow}>
                    {['Student', 'Job Seeker', 'Recruiter'].map((type) => (
                      <Pressable
                        key={type}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: accountType === type }}
                        onPress={() => setAccountType(type)}
                        style={[styles.accountTypeOption, accountType === type && styles.accountTypeSelected]}
                      >
                        <Text style={styles.accountTypeIcon}>{type === 'Student' ? '⌂' : type === 'Job Seeker' ? '▣' : '▥'}</Text>
                        <Text style={styles.accountTypeText}>{type}</Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              ) : null}

              {isSignup ? (
                <FormField
                  label="Full name"
                  value={name}
                  onChangeText={setName}
                  placeholder="Ananya Sharma"
                />
              ) : null}
              <FormField
                label="Email address"
                value={email}
                onChangeText={setEmail}
                placeholder={isSignup ? 'you@university.edu' : 'ananya.sharma@stanford.edu'}
                keyboardType="email-address"
              />
              <FormField
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder={isSignup ? 'Minimum 8 characters' : 'Enter your password'}
                secureTextEntry={!showPassword}
                rightElement={
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Toggle password visibility"
                    onPress={() => setShowPassword((visible) => !visible)}
                    hitSlop={8}
                  >
                    <Text style={styles.inlineLink}>{showPassword ? 'Hide' : 'Show'}</Text>
                  </Pressable>
                }
              />
              {isSignup
                ? <Text style={styles.passwordHint}>Include at least one number and one uppercase letter.</Text>
                : null}

              {!isSignup ? (
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: keepSignedIn }}
                  onPress={() => setKeepSignedIn((checked) => !checked)}
                  style={styles.checkboxRow}
                >
                  <View style={[styles.checkbox, keepSignedIn && styles.checkboxChecked]}>
                    {keepSignedIn ? <Text style={styles.checkboxTick}>✓</Text> : null}
                  </View>
                  <Text style={styles.keepText}>Keep me signed in on this device</Text>
                </Pressable>
              ) : null}

              <Pressable
                accessibilityRole="button"
                onPress={submit}
                style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}
              >
                <Text style={styles.submitText}>{isSignup ? 'Create CareerNest Account' : 'Sign In to Account'}</Text>
              </Pressable>

              {!isSignup ? (
                <View style={styles.signupRow}>
                  <Text style={styles.signupPrompt}>New to CareerNest?</Text>
                  <Pressable accessibilityRole="button" onPress={() => setScreen('signup')}>
                    <Text style={styles.inlineLink}>Create a free account</Text>
                  </Pressable>
                </View>
              ) : null}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  header: {
    minHeight: 64,
    paddingHorizontal: 20,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 36, height: 36, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  logoMark: { color: colors.white, fontSize: 22, fontFamily: 'Inter_600SemiBold' },
  brandName: { color: colors.text, fontSize: 19, fontFamily: 'InterTight_600SemiBold' },
  backLink: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 8 },
  backArrow: { color: colors.muted, fontSize: 24, lineHeight: 26 },
  backText: { color: colors.muted, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 16 },
  loginCard: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  brandPanel: { backgroundColor: colors.primary, padding: 24, gap: 16 },
  welcomePill: { alignSelf: 'flex-start', borderRadius: 999, backgroundColor: colors.secondary, paddingHorizontal: 12, paddingVertical: 6 },
  welcomeText: { color: colors.white, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  panelTitle: { color: colors.white, fontSize: 30, lineHeight: 37, letterSpacing: -0.5, fontFamily: 'InterTight_700Bold' },
  panelCopy: { color: colors.primaryContainer, fontSize: 14, lineHeight: 21, fontFamily: 'Inter_400Regular' },
  panelDivider: { height: 1, backgroundColor: colors.secondary, marginTop: 2 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  check: { color: colors.primaryContainer, fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  benefitText: { color: colors.primaryContainer, fontSize: 12, fontFamily: 'Inter_400Regular' },
  formPanel: { padding: 24, gap: 16 },
  formIntro: { gap: 5, marginBottom: 2 },
  formTitle: { color: colors.text, fontSize: 25, lineHeight: 32, fontFamily: 'InterTight_600SemiBold' },
  formSubtitle: { color: colors.muted, fontSize: 13, lineHeight: 20, fontFamily: 'Inter_400Regular' },
  accountTypeGroup: { gap: 8 },
  accountTypeRow: { flexDirection: 'row', gap: 8 },
  accountTypeOption: { flex: 1, minHeight: 74, padding: 9, borderWidth: 1, borderColor: colors.border, borderRadius: 8, justifyContent: 'center', gap: 4, backgroundColor: colors.white },
  accountTypeSelected: { borderColor: colors.secondary, backgroundColor: colors.secondaryContainer },
  accountTypeIcon: { color: colors.primary, fontSize: 19, lineHeight: 22 },
  accountTypeText: { color: colors.text, fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  signupCallout: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 8, backgroundColor: colors.secondaryContainer },
  signupCalloutIcon: { color: colors.primary, fontSize: 20 },
  signupCalloutText: { flex: 1, color: colors.primary, fontSize: 12, lineHeight: 18, fontFamily: 'Inter_400Regular' },
  passwordHint: { color: colors.muted, fontSize: 12, lineHeight: 18, fontFamily: 'Inter_400Regular', marginTop: -8 },
  fieldGroup: { gap: 6 },
  fieldHeading: { minHeight: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: colors.text, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  inputWrap: { minHeight: 46, justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 8, backgroundColor: colors.white },
  input: { paddingHorizontal: 13, paddingVertical: 11, color: colors.text, fontSize: 14, fontFamily: 'Inter_400Regular' },
  inlineLink: { color: colors.secondary, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 2 },
  checkbox: { width: 18, height: 18, borderWidth: 1, borderColor: colors.border, borderRadius: 4, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  checkboxChecked: { borderColor: colors.primary, backgroundColor: colors.primary },
  checkboxTick: { color: colors.white, fontSize: 12, lineHeight: 15, fontFamily: 'Inter_600SemiBold' },
  keepText: { color: colors.muted, fontSize: 12, fontFamily: 'Inter_400Regular' },
  submitButton: { minHeight: 48, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginTop: 2 },
  submitText: { color: colors.white, fontSize: 14, fontFamily: 'Inter_600SemiBold' },
  pressed: { opacity: 0.8 },
  signupRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  signupPrompt: { color: colors.muted, fontSize: 12, fontFamily: 'Inter_400Regular' },
});
