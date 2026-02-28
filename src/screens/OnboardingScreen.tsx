import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import WelcomeSlides from './onboarding/WelcomeSlides';
import AvatarStyleSelection from './onboarding/AvatarStyleSelection';
import BasicCustomization from './onboarding/BasicCustomization';
import InterestTagSelection from './onboarding/InterestTagSelection';
import PersonalityTuning from './onboarding/PersonalityTuning';
import LocalizationService from '../services/LocalizationService';

const OnboardingScreen: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    { component: WelcomeSlides, props: {} },
    { component: AvatarStyleSelection, props: {} },
    { component: BasicCustomization, props: {} },
    { component: InterestTagSelection, props: {} },
    { component: PersonalityTuning, props: {} },
  ];
  
  const handleContinue = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // 完成 onboarding
      console.log('Onboarding completed!');
    }
  };
  
  const handleSkip = () => {
    // 跳过 onboarding
    console.log('Onboarding skipped!');
  };
  
  const CurrentComponent = steps[currentStep].component;
  
  return (
    <View style={styles.container}>
      <CurrentComponent 
        onContinue={handleContinue}
        showSkip={currentStep === 0}
        onSkip={handleSkip}
        t={LocalizationService.t}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default OnboardingScreen;