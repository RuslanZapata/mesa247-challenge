type ExperimentId = 'restaurant-card-variant';

export const getExperimentVariant = (experimentId: ExperimentId): 'A' | 'B' => {
  const storageKey = `exp_${experimentId}`;
  const savedVariant = typeof window !== 'undefined' ? localStorage.getItem(storageKey) : null;

  if (savedVariant) return savedVariant as 'A' | 'B';

  const newVariant = Math.random() < 0.5 ? 'A' : 'B';
  if (typeof window !== 'undefined') {
    localStorage.setItem(storageKey, newVariant);
  }
  
  console.log(`[Experiment Exposure]: ${experimentId} -> ${newVariant}`);
  return newVariant;
};