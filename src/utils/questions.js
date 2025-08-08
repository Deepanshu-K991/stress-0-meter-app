export const stressQuestions = [
  {
    id: 1,
    question: "How would you rate your overall energy level today?",
    type: "scale",
    options: [
      { value: 1, label: "Extremely low/exhausted" },
      { value: 2, label: "Very low" },
      { value: 3, label: "Low" },
      { value: 4, label: "Below average" },
      { value: 5, label: "Average" },
      { value: 6, label: "Above average" },
      { value: 7, label: "Good" },
      { value: 8, label: "High" },
      { value: 9, label: "Very high" },
      { value: 10, label: "Very high/energetic" }
    ]
  },
  {
    id: 2,
    question: "How often have you experienced headaches in the past week?",
    type: "multiple",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "1-2 times" },
      { value: 2, label: "3-4 times" },
      { value: 3, label: "5-6 times" },
      { value: 4, label: "Daily" }
    ]
  },
  {
    id: 3,
    question: "How has your sleep quality been recently?",
    type: "multiple",
    options: [
      { value: 4, label: "Very poor (frequent waking/insomnia)" },
      { value: 3, label: "Poor (difficulty falling asleep)" },
      { value: 2, label: "Fair (some disruption)" },
      { value: 1, label: "Good (mostly restful)" },
      { value: 0, label: "Excellent (deep, uninterrupted sleep)" }
    ]
  },
  {
    id: 4,
    question: "On a scale of 1-10, how overwhelmed do you feel right now?",
    type: "scale",
    options: Array.from({length: 10}, (_, i) => ({
      value: i + 1,
      label: i === 0 ? "Not overwhelmed at all" : i === 9 ? "Completely overwhelmed" : `${i + 1}`
    }))
  },
  {
    id: 5,
    question: "How frequently have you felt anxious or worried in the past 3 days?",
    type: "multiple",
    options: [
      { value: 0, label: "Not at all" },
      { value: 1, label: "Occasionally" },
      { value: 2, label: "Several times a day" },
      { value: 3, label: "Most of the time" },
      { value: 4, label: "Constantly" }
    ]
  },
  {
    id: 6,
    question: "How would you describe your mood today?",
    type: "multiple",
    options: [
      { value: 0, label: "Very positive" },
      { value: 1, label: "Mostly positive" },
      { value: 2, label: "Neutral" },
      { value: 3, label: "Somewhat negative" },
      { value: 4, label: "Very negative" }
    ]
  },
  {
    id: 7,
    question: "How difficult has it been to concentrate on tasks recently?",
    type: "scale",
    options: Array.from({length: 10}, (_, i) => ({
      value: i + 1,
      label: i === 0 ? "Very easy to focus" : i === 9 ? "Extremely difficult to focus" : `${i + 1}`
    }))
  },
  {
    id: 8,
    question: "How often have you felt irritable or short-tempered in the past week?",
    type: "multiple",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Very frequently" }
    ]
  },
  {
    id: 9,
    question: "Have you been avoiding social activities or interactions more than usual?",
    type: "multiple",
    options: [
      { value: 0, label: "Not at all" },
      { value: 1, label: "Slightly more" },
      { value: 2, label: "Moderately more" },
      { value: 3, label: "Significantly more" },
      { value: 4, label: "Completely avoiding" }
    ]
  },
  {
    id: 10,
    question: "How manageable is your current workload or daily responsibilities?",
    type: "scale",
    options: Array.from({length: 10}, (_, i) => ({
      value: i + 1,
      label: i === 0 ? "Very manageable" : i === 9 ? "Completely unmanageable" : `${i + 1}`
    }))
  },
  {
    id: 11,
    question: "How often do you feel like you have enough time to complete your tasks?",
    type: "multiple",
    options: [
      { value: 0, label: "Always" },
      { value: 1, label: "Most of the time" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Rarely" },
      { value: 4, label: "Never" }
    ]
  },
  {
    id: 12,
    question: "On a scale of 1-10, how much pressure do you feel from external expectations?",
    type: "scale",
    options: Array.from({length: 10}, (_, i) => ({
      value: i + 1,
      label: i === 0 ? "No pressure" : i === 9 ? "Extreme pressure" : `${i + 1}`
    }))
  },
  {
    id: 13,
    question: "How effective are your current stress management techniques?",
    type: "multiple",
    options: [
      { value: 0, label: "Very effective" },
      { value: 1, label: "Somewhat effective" },
      { value: 2, label: "Neutral" },
      { value: 3, label: "Somewhat ineffective" },
      { value: 4, label: "Not effective at all" }
    ]
  },
  {
    id: 14,
    question: "How supported do you feel by friends, family, or colleagues?",
    type: "scale",
    options: Array.from({length: 10}, (_, i) => ({
      value: i + 1,
      label: i === 0 ? "Not supported at all" : i === 9 ? "Very well supported" : `${i + 1}`
    }))
  },
  {
    id: 15,
    question: "How has your appetite changed recently?",
    type: "multiple",
    options: [
      { value: 0, label: "Much less than usual" },
      { value: 1, label: "Somewhat less" },
      { value: 2, label: "No change" },
      { value: 3, label: "Somewhat more" },
      { value: 4, label: "Much more than usual" }
    ]
  }
];
