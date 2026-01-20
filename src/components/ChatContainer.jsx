import { Avatar, Box, Grid, Typography } from '@mui/material';
import React, { Fragment } from 'react';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { stringToJSON } from '../utils/stringHelper';
import { formatToTimeLocaleString } from '../utils/dateTimeHelper';

const ChatBubble = (props) => {
  const { 
    date,
    message = '',
    hidden = false,
    role = 'sender',
    messageStatus='',
    isTablet = false,
    isMobile = false,
    theme='light'
  } = props;

  return (
    <Fragment>
      { !Boolean(hidden) && (
        <Box>
          <Grid >
            <Grid container item spacing={1} alignItems='center'>
              {
                (role ===  'sender' && !(isMobile || isTablet)) && (
                  <Grid item>
                    <Avatar/>
                  </Grid>
                )
              }
    
              <Grid item>
                <Box 
                  sx={{
                    padding: 2,
                    backgroundColor: (role === 'sender') ? '#FF6E6E' : '#F0F0F0',
                    borderRadius: (role === 'sender') ? '20px 20px 20px 0' : '20px 20px 0 20px',
                    height: '100%',
                    maxWidth: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    overflowWrap: 'break-word',
                    wordWrap: 'break-word',
                    wordBreak: 'break-word',
                    hyphens: 'auto',
                    color: (theme === 'light' && role === 'sender') ? '#fff' : '#000',
                    border: (role === 'sender') ? 'inherit' :(theme === 'light') ? '1px solid black' : 'inherit'
                  }}
                >
                  <Typography variant='body1'>{message ?? ''}</Typography>
                </Box>
              </Grid>
              {
                (role ===  'receiver' && !(isMobile || isTablet)) && (
                  <Grid item>
                    <Avatar sx={{ bgcolor: 'pink'}}>You</Avatar>
                  </Grid>
                )
              }
            </Grid>
    
            <Grid container item justifyContent={(role === 'sender') ? 'flex-start' : 'flex-end'}> 
              {role === 'receiver' && messageStatus === 'ongoing' ? (
                <Typography color="grey" start>Sending...</Typography>
              ) : (
                <Typography color="grey" start>{formatToTimeLocaleString(date)}{role === 'receiver' && <DoneAllIcon sx={{color:'green'}}/>}</Typography>
              )}
            </Grid>
          </Grid>
        </Box>
      )}
    </Fragment>
  );
};

const ChatContainer = (props) => {
  const { 
    conversation, 
    isTablet = false,
    isMobile = false,
    theme='light',
    timezone = 'UTC' 
  } = props;
  
  return (
    <Box>
      <Grid container direction={'column'}>
        <Grid container justifyContent={'flex-start'} alignItems={'center'}>
          <ChatBubble 
            role='sender'
            date={conversation?.received_at}
            message={stringToJSON(conversation?.message_snapshot, 'content')}
            messageStatus={conversation?.status}
            isMobile={isMobile}
            isTablet={isTablet}
            theme={theme}
          />
        </Grid>
        <Grid container direction={'row'} justifyContent={'flex-end'} alignItems={'center'}>
          <ChatBubble 
            role='receiver'
            hidden={!Boolean(conversation?.message_response)}
            date={conversation?.sent_at}
            message={conversation?.message_response}
            messageStatus={conversation?.status}
            isMobile={isMobile}
            isTablet={isTablet}
            theme={theme}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default ChatContainer;