import { Box, Tooltip, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const ChatTimer = (props) => {

  const {
    initialSeconds,
    variant='subtitle1', 
    onTimeOut, 
    isTablet, 
    isMobile, 
    totalMessages, 
    remainingMessages
  } = props;

  const [ remainingSecond, setRemainingSecond] = useState(null);
  const [intervalId, setIntervalId] = useState(null);
  const [ timerDetails, seTimerDetils ] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    setRemainingSecond(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    setRemainingSecond(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (remainingSecond === 0) {
      clearInterval(intervalId);
      if(typeof onTimeOut === 'function') {
        onTimeOut();
        clearInterval(intervalId);
      }
    } else {
      seTimerDetils(prev => ({
        ...prev,
        days: Math.floor(remainingSecond / (3600 * 24)),
        hours: Math.floor((remainingSecond % (3600 * 24)) / 3600),
        minutes: Math.floor((remainingSecond % 3600) / 60),
        seconds: remainingSecond % 60,
      }));
    }
  }, [remainingSecond]);
  
  useEffect(()=> {
    if(!remainingSecond) return;
    const intervalId = setInterval(() => {
      setRemainingSecond(prevSeconds => prevSeconds - 1);
    }, 1000);

    setIntervalId(intervalId);
    
    return () => clearInterval(intervalId);
  },[remainingSecond]);

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 1
        }}
      >
        <AccessTimeIcon fontSize='small' />
        {
          Boolean(remainingSecond) && (
            <Typography variant={variant} >{
              ` ${ (timerDetails?.days !=0) ? `${timerDetails?.days.toString().padStart(2, '0')}:` : ''}
                ${timerDetails?.hours.toString().padStart(2, '0')}
                :${timerDetails?.minutes.toString().padStart(2, '0')}
                :${timerDetails?.seconds.toString().padStart(2, '0')
            }
              `}</Typography>
          )
        }
      </Box>
      { (isMobile || isTablet) && (
        <Box  
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <Tooltip arrow title={'Total Messages Answered out of Overall Total Messages'}>
            <Typography variant='subtitle2'>{totalMessages ?? 0} out of {remainingMessages ?? 0}</Typography>
          </Tooltip>
        </Box>
      )}
    </Box>
  );
}

export default ChatTimer;
