import { Box, Paper, TextField, Typography, Popper, Badge, Tooltip } from '@mui/material';
import React, { useEffect, useRef, useState, useCallback }  from 'react';
import MessageIcon from '@mui/icons-material/Message';
import  isBlank  from '../utils/isBlank';

const ChatText = (props) => {
  const {
    fullWidth = true,
    variant = 'outlined',
    helperText,
    placeholder,
    onChange,
    value = '',
    disabled = false,
    minCharacters=8,
    maxCharacters=255,
    onSubmit,
  } = props;
  const [ anchorEl, setAnchorEl ] = useState(null);
  const ref = useRef(null);
  const handleOnTextFieldActions = (event) =>event.preventDefault();
  const handleOnChange = useCallback((event) => {
    if(typeof onChange === 'function') onChange(event.target.value);
  });

  const handleOnKeyUp = (event) => {
    const userResponseCharacterLength = value.split('').length;
    if((userResponseCharacterLength >=  minCharacters) && (userResponseCharacterLength <= maxCharacters) && (!isBlank(value))) {
      if(event.key === 'Enter') {
        if(typeof onSubmit === 'function') onSubmit(value);
      }
    }
  };

  useEffect(()=>{
   if(!ref) return;
    setAnchorEl(ref.current); 
  },[ref]);

  return (
    <Paper
      display={'flex'}
      flexDirection={'column'}
    >
      <Box display="flex" justifyContent="flex-end">
      <Box flexGrow={1} alignItems={'center'}>
       {(!disabled) &&( <Badge badgeContent={1} color='error'>
          <Tooltip arrow title={' New message has arrived'} >
            <MessageIcon color='info'/>
          </Tooltip>
        </Badge>)}
      </Box>
        <Typography
          ref={ref}
          color={(minCharacters >  value.length || maxCharacters < value.length) ? 'red': 'grey'}
        >
          {value.length}/{maxCharacters}
        </Typography>
        <Popper
          open={(minCharacters >  value.length || maxCharacters < value.length) && (!disabled)}
          anchorEl={anchorEl}
          placement='top-end'
          position={'absolute'}
          sx={{
            background:'grey',
            borderRadius:'4px',
            zIndex:9999,
            padding:1,
          }}
        >
          <Typography>
            {
              (minCharacters >  value.length  ? 'Message is too short' : ' Message is too long')
            }
          </Typography>
        </Popper>
      </Box>
      <Paper>
        <TextField
          disabled={Boolean(disabled)}
          autoFocus={true}
          value={value}
          autoComplete='off'
          inputRef={(input) => input && input.focus()}
          fullWidth={fullWidth}
          variant={variant}
          helperText={isBlank(value) ? 'Please Enter a message ': 'Press ENTER to submit your message'}
          placeholder={placeholder ?? 'Type your message here...'}
          onCopy={handleOnTextFieldActions}
          onPaste={handleOnTextFieldActions}
          onCut={handleOnTextFieldActions}
          onKeyUp={handleOnKeyUp}
          onChange={handleOnChange}
          inputProps={{ style: { height:50 } }}
          sx={{p:1}}
        />
      </Paper>
    </Paper>
  );
}

export default ChatText;
