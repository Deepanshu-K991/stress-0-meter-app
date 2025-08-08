'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Question from './Question';
import { stressQuestions } from '../utils/questions';
import { saveToLocalStorage, calculateStressScore, getStressLevel } from '../utils/storage';

export default function StressometerForm() {
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const router = useRouter();

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: parseInt(value)
    }));
  };

  const handleNext = () => {
    if (currentQuestion < stressQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeAssessment();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const completeAssessment = () => {
  const stressScore = calculateStressScore(answers);
  const stressLevel = getStressLevel(stressScore);
  
  const assessmentData = {
    answers,
    stressScore,
    stressLevel: stressLevel.level,
    timestamp: new Date().toISOString(),
    completedAt: new Date().toLocaleString()
  };

  const saved = saveToLocalStorage('stressAssessment', assessmentData);
  
  if (saved) {
    setIsCompleted(true);
    setTimeout(() => {
      router.push('/personal-details'); // Changed from '/payment'
    }, 3000);
  } else {
    alert('Error saving assessment. Please try again.');
  }
};


  const currentQuestionData = stressQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / stressQuestions.length) * 100;
  const canProceed = answers[currentQuestionData?.id] !== undefined;

  if (isCompleted) {
    return (
      <div className="stress-assessment">
        <div className="completion-card">
          <h2 className="completion-title">✅ Assessment Completed!</h2>
          <p className="completion-text">Your stress assessment has been saved successfully.</p>
          <p className="completion-text">Redirecting to Personal Information page...</p>
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestionData) {
    return (
      <div className="stress-assessment">
        <div className="loading-card">
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="stress-assessment">
      {/* Header Section */}
      <h1 className="assessment-title">Stress Assessment</h1>
      <div className="question-number">
        Question {currentQuestion + 1} of {stressQuestions.length}
      </div>
      
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Section */}
      <div className="question-text">
        {currentQuestionData.question}
      </div>

      {/* Radio Options */}
      <div className="radio-group">
        {currentQuestionData.options.map((option, index) => (
          <div key={`${currentQuestionData.id}-${index}`} className="radio-option">
            <input 
              type="radio"
              id={`${currentQuestionData.id}-${index}`}
              name={`question-${currentQuestionData.id}`}
              value={option.value}
              checked={answers[currentQuestionData.id] === option.value}
              onChange={(e) => handleAnswerChange(currentQuestionData.id, e.target.value)}
            />
            <label htmlFor={`${currentQuestionData.id}-${index}`}>
              {option.label}
            </label>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="form-navigation">
        <button 
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className={`btn-nav ${currentQuestion === 0 ? 'disabled' : ''}`}
        >
          Previous
        </button>
        
        <button 
          onClick={handleNext}
          disabled={!canProceed}
          className={`btn-nav btn-primary ${!canProceed ? 'disabled' : ''}`}
        >
          {currentQuestion === stressQuestions.length - 1 ? 'Complete Assessment' : 'Next'}
        </button>
      </div>
    </div>
  );
}
