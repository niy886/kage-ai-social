import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import WelcomeSlides from './WelcomeSlides';
import AvatarStyleSelection from './AvatarStyleSelection';
import BasicCustomization from './BasicCustomization';
import InterestTagSelection from './InterestTagSelection';
import PersonalityTuning from './PersonalityTuning';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  
  const handleContinue = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };
  
  const handleSkip = () => {
    // 跳过到完成
    onComplete();
  };
  
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <WelcomeSlides
            title="ようこそ、Kageの世界へ。"
            description="Kageは、あなたの\"もう一人のジブン\"。好きなスタイルで作ろう。"
            onContinue={handleContinue}
            showSkip={true}
            onSkip={handleSkip}
          />
        );
      case 1:
        return <AvatarStyleSelection onContinue={handleContinue} />;
      case 2:
        return <BasicCustomization onContinue={handleContinue} />;
      case 3:
        return <InterestTagSelection onContinue={handleContinue} />;
      case 4:
        return <PersonalityTuning onContinue={handleContinue} />;
      default:
        return null;
    }
  };
  
  return <View style={styles.container}>{renderCurrentStep()}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default OnboardingScreen;