'use client';

import { useState, useEffect } from 'react';
import { 
  Container, 
  Button, 
  Switch, 
  FormControlLabel, 
  Typography, 
  Box,
  Alert,
  Snackbar,
  IconButton,
  Tooltip
} from '@mui/material';
import { motion } from 'framer-motion';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import LanguageIcon from '@mui/icons-material/Language';

import AnimatedBackground from '@/components/AnimatedBackground';
import ParticipantInput from '@/components/ParticipantInput';
import PrizeInput from '@/components/PrizeInput';
import RollingSlot from '@/components/RollingSlot';
import ResultsList from '@/components/ResultsList';
import ConfirmDialog from '@/components/ConfirmDialog';

import { Participant, Prize, DrawResult, AppState, Language } from '@/types';
import { 
  shuffle, 
  generateId, 
  saveToLocalStorage, 
  loadFromLocalStorage, 
  clearLocalStorage,
  getInitialState 
} from '@/lib/utils';
import { translations } from '@/lib/translations';

import styles from './page.module.css';

export default function Home() {
  const [appState, setAppState] = useState<AppState>({
    ...getInitialState(),
    settings: {
      allowDuplicates: false,
      language: 'en',
      backgroundType: 'video',
      videoUrl: '/bg/bgv.mp4',
    },
  });
  const [isRolling, setIsRolling] = useState(false);
  const [isRedrawing, setIsRedrawing] = useState(false);
  const [currentRoll, setCurrentRoll] = useState<{ name: string; prize: string } | null>(null);
  const [error, setError] = useState<string>('');
  const [restartDialogOpen, setRestartDialogOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const t = translations[appState.settings.language];

  // Load from localStorage on mount
  useEffect(() => {
    const loaded = loadFromLocalStorage();
    if (loaded) {
      setAppState(loaded);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveToLocalStorage(appState);
  }, [appState]);

  const updateParticipants = (participants: Participant[]) => {
    setAppState(prev => ({
      ...prev,
      participants,
      availableParticipants: prev.results.length === 0 
        ? participants 
        : prev.availableParticipants,
    }));
  };

  const updatePrizeCount = (count: number) => {
    setAppState(prev => {
      const prizes: Prize[] = Array.from({ length: count }, (_, i) => ({
        id: generateId(),
        number: i + 1,
      }));
      
      return {
        ...prev,
        totalPrizes: count,
        availablePrizes: prev.results.length === 0 ? prizes : prev.availablePrizes,
      };
    });
  };

  const toggleDuplicates = () => {
    setAppState(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        allowDuplicates: !prev.settings.allowDuplicates,
      },
    }));
  };

  const toggleLanguage = () => {
    setAppState(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        language: prev.settings.language === 'en' ? 'zh' : 'en',
      },
    }));
  };

  const initializePools = () => {
    const prizes: Prize[] = Array.from({ length: appState.totalPrizes }, (_, i) => ({
      id: generateId(),
      number: i + 1,
    }));

    setAppState(prev => ({
      ...prev,
      availablePrizes: shuffle(prizes),
      availableParticipants: shuffle([...prev.participants]),
    }));
  };

  const handleDraw = () => {
    // Validation
    if (appState.participants.length === 0) {
      setError(t.errorNoParticipants);
      return;
    }

    if (appState.totalPrizes <= 0) {
      setError(t.errorInvalidPrizes);
      return;
    }

    // Initialize pools if this is the first draw
    if (appState.results.length === 0) {
      const prizes: Prize[] = Array.from({ length: appState.totalPrizes }, (_, i) => ({
        id: generateId(),
        number: i + 1,
      }));

      const shuffledPrizes = shuffle(prizes);
      const shuffledParticipants = shuffle([...appState.participants]);

      if (shuffledParticipants.length === 0) {
        setError(t.errorNoAvailableParticipants);
        return;
      }

      if (shuffledPrizes.length === 0) {
        setError(t.errorNoAvailablePrizes);
        return;
      }

      // Start rolling
      setIsRolling(true);
      setCurrentRoll({
        name: shuffledParticipants[0].name,
        prize: shuffledPrizes[0].number.toString(),
      });

      // Stop after 3 seconds
      setTimeout(() => {
        const winner = shuffledParticipants[0];
        const prize = shuffledPrizes[0];

        const result: DrawResult = {
          id: generateId(),
          participantName: winner.name,
          prizeNumber: prize.number,
          timestamp: Date.now(),
        };

        setAppState(prev => ({
          ...prev,
          availablePrizes: shuffledPrizes.slice(1),
          availableParticipants: prev.settings.allowDuplicates 
            ? shuffle([...prev.participants]) // Reshuffle all participants for randomness
            : shuffledParticipants.slice(1),
          results: [result, ...prev.results],
        }));

        setIsRolling(false);
        setCurrentRoll({
          name: winner.name,
          prize: prize.number.toString(),
        });
      }, 3000);

      return;
    }

    // Subsequent draws
    if (appState.availableParticipants.length === 0) {
      setError(t.errorNoAvailableParticipants);
      return;
    }

    if (appState.availablePrizes.length === 0) {
      setError(t.errorNoAvailablePrizes);
      return;
    }

    // Start rolling
    setIsRolling(true);
    setCurrentRoll({
      name: appState.availableParticipants[0].name,
      prize: appState.availablePrizes[0].number.toString(),
    });

    // Stop after 3 seconds
    setTimeout(() => {
      const winner = appState.availableParticipants[0];
      const prize = appState.availablePrizes[0];

      const result: DrawResult = {
        id: generateId(),
        participantName: winner.name,
        prizeNumber: prize.number,
        timestamp: Date.now(),
      };

      setAppState(prev => ({
        ...prev,
        availablePrizes: prev.availablePrizes.slice(1),
        availableParticipants: prev.settings.allowDuplicates 
          ? shuffle([...prev.participants]) // Reshuffle all participants for randomness
          : prev.availableParticipants.slice(1),
        results: [result, ...prev.results],
      }));

      setIsRolling(false);
      setCurrentRoll({
        name: winner.name,
        prize: prize.number.toString(),
      });
    }, 3000);
  };

  const handleRedraw = () => {
    // Can only redraw if there's at least one result
    if (appState.results.length === 0) {
      return;
    }

    // Check if there are available prizes
    if (appState.availablePrizes.length === 0) {
      setError(t.errorNoAvailablePrizes);
      return;
    }

    // Get the last winner name
    const lastResult = appState.results[0];
    const winnerName = lastResult.participantName;

    // Start redrawing (only prize slot)
    setIsRedrawing(true);
    setCurrentRoll({
      name: winnerName, // Keep the same winner
      prize: appState.availablePrizes[0].number.toString(),
    });

    // Stop after 3 seconds
    setTimeout(() => {
      const newPrize = appState.availablePrizes[0];

      const newResult: DrawResult = {
        id: generateId(),
        participantName: winnerName,
        prizeNumber: newPrize.number,
        timestamp: Date.now(),
      };

      setAppState(prev => {
        // Remove the old prize from available prizes
        const updatedPrizes = prev.availablePrizes.slice(1);
        
        // Add back the old prize to the pool
        const oldPrize: Prize = {
          id: generateId(),
          number: lastResult.prizeNumber,
        };
        const prizesWithOld = shuffle([...updatedPrizes, oldPrize]);

        // Replace the first result with the new one
        const updatedResults = [newResult, ...prev.results.slice(1)];

        return {
          ...prev,
          availablePrizes: prizesWithOld,
          results: updatedResults,
        };
      });

      setIsRedrawing(false);
      setCurrentRoll({
        name: winnerName,
        prize: newPrize.number.toString(),
      });
    }, 3000);
  };

  const handleRestart = () => {
    setRestartDialogOpen(false);
    
    const prizes: Prize[] = Array.from({ length: appState.totalPrizes }, (_, i) => ({
      id: generateId(),
      number: i + 1,
    }));

    setAppState(prev => ({
      ...prev,
      availablePrizes: shuffle(prizes),
      availableParticipants: shuffle([...prev.participants]),
      results: [],
    }));

    setCurrentRoll(null);
    setIsRolling(false);
  };

  const handleReset = () => {
    setResetDialogOpen(false);
    clearLocalStorage();
    setAppState(getInitialState());
    setCurrentRoll(null);
    setIsRolling(false);
  };

  return (
    <>
      <AnimatedBackground 
        type={appState.settings.backgroundType}
        videoUrl={appState.settings.videoUrl}
      />
      
      <Container maxWidth="lg" className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={styles.header}
        >
          <Typography variant="h3" className={styles.title}>
            {t.appTitle}
          </Typography>
          
          <Tooltip title={t.languageToggle}>
            <IconButton 
              onClick={toggleLanguage}
              className={styles.languageButton}
            >
              <LanguageIcon />
              <Typography variant="body2" className={styles.languageText}>
                {t.languageToggle}
              </Typography>
            </IconButton>
          </Tooltip>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={styles.inputSection}
        >
          <div className={styles.inputGrid}>
            <ParticipantInput
              participants={appState.participants}
              onParticipantsChange={updateParticipants}
              title={t.participantsTitle}
              addLabel={t.addParticipant}
              placeholder={t.participantPlaceholder}
              removeLabel={t.removeParticipant}
              disabled={appState.results.length > 0}
            />
            
            <div className={styles.rightInputs}>
              <PrizeInput
                value={appState.totalPrizes}
                onChange={updatePrizeCount}
                title={t.prizesTitle}
                placeholder={t.prizesPlaceholder}
                disabled={appState.results.length > 0}
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={appState.settings.allowDuplicates}
                    onChange={toggleDuplicates}
                    className={styles.switch}
                    disabled={appState.results.length > 0}
                  />
                }
                label={
                  <div>
                    <Typography className={styles.switchLabel}>
                      {t.duplicateMode}
                    </Typography>
                    <Typography variant="caption" className={styles.switchHelp}>
                      {t.duplicateModeHelp}
                    </Typography>
                  </div>
                }
                className={styles.switchControl}
              />
            </div>
          </div>
        </motion.div>

        {/* Rolling Slots */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={styles.slotsSection}
        >
          <div className={styles.slotsGrid}>
            <RollingSlot
              items={appState.availableParticipants.length > 0 
                ? appState.availableParticipants.map(p => p.name)
                : appState.participants.map(p => p.name)
              }
              isRolling={isRolling && !isRedrawing}
              result={currentRoll?.name || null}
              label={t.nameSlot}
            />
            
            <RollingSlot
              items={appState.availablePrizes.length > 0
                ? appState.availablePrizes.map(p => p.number.toString())
                : Array.from({ length: appState.totalPrizes }, (_, i) => (i + 1).toString())
              }
              isRolling={isRolling || isRedrawing}
              result={currentRoll?.prize || null}
              label={t.prizeSlot}
            />
          </div>
          
          <div className={styles.drawButtonGroup}>
            <Button
              variant="contained"
              size="large"
              onClick={handleDraw}
              disabled={isRolling || isRedrawing}
              className={styles.drawButton}
              startIcon={<PlayArrowIcon />}
            >
              {isRolling ? t.drawing : t.drawButton}
            </Button>
            
            <Button
              variant="contained"
              size="large"
              onClick={handleRedraw}
              disabled={isRolling || isRedrawing || appState.results.length === 0 || appState.availablePrizes.length === 0}
              className={styles.redrawButton}
              startIcon={<PlayArrowIcon />}
            >
              {isRedrawing ? t.redrawing : t.redrawButton}
            </Button>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={styles.resultsSection}
        >
          <ResultsList
            results={appState.results}
            title={t.resultsTitle}
            noResultsText={t.noResults}
            winnerLabel={t.winner}
            prizeLabel={t.prize}
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={styles.actionButtons}
        >
          <Button
            variant="outlined"
            onClick={() => setRestartDialogOpen(true)}
            startIcon={<RestartAltIcon />}
            className={styles.restartButton}
            disabled={appState.results.length === 0}
          >
            {t.restart}
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => setResetDialogOpen(true)}
            startIcon={<DeleteForeverIcon />}
            className={styles.resetButton}
          >
            {t.reset}
          </Button>
        </motion.div>
      </Container>

      {/* Dialogs */}
      <ConfirmDialog
        open={restartDialogOpen}
        title={t.restartTitle}
        message={t.restartMessage}
        confirmLabel={t.confirm}
        cancelLabel={t.cancel}
        onConfirm={handleRestart}
        onCancel={() => setRestartDialogOpen(false)}
      />
      
      <ConfirmDialog
        open={resetDialogOpen}
        title={t.resetTitle}
        message={t.resetMessage}
        confirmLabel={t.confirm}
        cancelLabel={t.cancel}
        onConfirm={handleReset}
        onCancel={() => setResetDialogOpen(false)}
      />

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={4000}
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setError('')} 
          severity="error"
          variant="filled"
          className={styles.alert}
        >
          {error}
        </Alert>
      </Snackbar>
    </>
  );
}
