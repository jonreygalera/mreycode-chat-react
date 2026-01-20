import React, { useState, useEffect, useRef } from 'react'
import { Box, Popper, Grid, Paper, Toolbar, Tooltip, Typography, IconButton, Chip, Divider } from '@mui/material';
import ChatLayout from './ChatLayout';
import ChatContainer from './ChatContainer';
import ChatProfile from './ChatProfile';
import ChatText from './ChatText';
import ChatTimer from './ChatTimer';
import ChatApi from '../core/ChatApi';
import CircleIcon from '@mui/icons-material/Circle';
import InfoIcon from '@mui/icons-material/Info';
import { convertSecondsToTime, formatDate } from '../utils/dateTimeHelper';

let chatCore;

const PERSONA = {
  name: Math.random().toString(36).slice(2,),
  age: Math.floor(Math.random() * 16) + 20,
  online: true,
};

const SUBSCRIBER = {
  name: Math.random().toString(36).slice(2,),
  age: Math.floor(Math.random() * 16) + 20,
  online: true,
};

const ChatSimulator = (props) => {
  const {
    messengerName = null,
    clientId,
    url,
    apiKey,
    messengerId,
    settings,
    onChatEnd, 
    onSettingsError,
    theme,
  } = props;
 
  const [isLoading, setIsLoading] = useState(true);
  const [ userResponse, setUserResponse ] = useState('');
  const [ messages, setMessages ] = useState([]);
  const [ newOngoingConversation, setNewOngoingConversation ] = useState([]);
  const [ conversationSettings, setConversationSetting ] = useState([]);
  const [ totalMessages, setTotalMessages ] = useState(0);
  const [ remainingMessages, setRemainingMessages ] = useState(0);
  const [ countdownTime, setCountDownTime ] = useState(null);
  const [ isChatDone, setisChatDone ] = useState(false);
  const [ accessToken, setAccessToken ] = useState(null);
  const [ anchorEl, setAnchorEl ] = useState(null);
  const [ isOnline, setIsOnline ] = useState(false);

  const scrollRef = useRef(null);
  const infoRef = useRef(null);

  const getSetting = (slug, settings) => (settings?.find((setting) => setting.slug === slug))?.value;

  const handleOnTriggerTextArea = (value) => {
    const cloneMessages = messages;
    const findConversationIndex = cloneMessages.findIndex((message) => message.id === newOngoingConversation.id);
    cloneMessages[findConversationIndex].message_response = value;
    setMessages(cloneMessages);
    const messageResponseData = {
      conversation_id: newOngoingConversation.id,
      message_response: value,
      close_conversation: 'no',
    };
    handleOnSaveConversation(messageResponseData);
  };

  const handleOnTimeOut = () => {
    const messageResponseData = {
      conversation_id: newOngoingConversation.id,
      message_response: '',
      close_conversation: 'yes',
    };
    handleOnSaveConversation(messageResponseData);
  };

  const handleOnChatProcess = (data) => {
    setisChatDone(true);
    if(data.status == 400) return onSettingsError(data?.data);
    if(typeof onChatEnd === 'function') onChatEnd(data);
  };

  const handleOnChatInitialize = async () => {
    setisChatDone(false);
    setIsLoading(true);
    const result = await chatCore.initializeChat();
    setIsOnline(result.ok);
    const data = result.data;
    if(result.ok) {
      const bearerToken = data?.data?.access_token;
      setAccessToken(bearerToken);
      chatCore.bearerToken(bearerToken);
    } else {
      handleOnChatProcess(result);
    }
    setIsLoading(false);
  }

  const handleOnRetrieveConversation = async() => {
    setUserResponse('');
    setIsLoading(true);
    const result = await chatCore.retrieveConversation();
    const conversationData = result.data;
    if(result.ok ){
      const ongoingConversation = conversationData?.ongoing_conversation;
      const conversationHistory = conversationData?.conversation_history;
      conversationHistory.push(ongoingConversation);
      const conversationSettings = conversationData?.conversation_settings.map((settings) => settings);

      setCountDownTime(conversationData.remaining_time);
      setConversationSetting(conversationSettings);
      setTotalMessages(conversationData?.total_messages);
      setRemainingMessages(getSetting('number-of-messages', conversationSettings));
      setMessages(conversationHistory);
      setNewOngoingConversation(conversationData?.ongoing_conversation);    
    } else {
      handleOnChatProcess(result);
    }
    setIsLoading(false);
  };

  const handleOnSaveConversation = async(data) => {
    setIsLoading(true);
    setCountDownTime(null);
    const result = await chatCore.saveConversation(data);
    if(result.ok){
      const cloneMessages = messages;
      const findConversationIndex = cloneMessages.findIndex((message) => message.id === newOngoingConversation.id);
      cloneMessages[findConversationIndex].status = 'handled';
      cloneMessages[findConversationIndex].sent_at = new Date();
      setMessages(cloneMessages);
      setTotalMessages(prev => prev + 1);
      handleOnRetrieveConversation();
    } else {
      handleOnChatProcess(result);
    }
    setIsLoading(false);
  };

  const hanldeOnClickHelp = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
    const timeout = setTimeout(()=> {
      setAnchorEl(null);
      clearTimeout(timeout);
    }, 3000);
  };

  const scrollToBottom = () => {
    scrollRef.current.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
  };

  useEffect(() => {
    if(
      !clientId ||
      !url ||
      !apiKey ||
      !messengerId ||
      !settings
    ) return;

    chatCore = new ChatApi(
      clientId,
      url,
      apiKey,
      messengerId,
      settings,
    );
    
    handleOnChatInitialize();

  }, [clientId, url, apiKey, messengerId, settings]);

  useEffect(()=>{
    if(!accessToken) return;
    handleOnRetrieveConversation();
  }, [accessToken]);

  useEffect(()=>{
    scrollToBottom();
  },[newOngoingConversation, userResponse]);

  useEffect(() => {
    if(!infoRef) return;
    setAnchorEl(infoRef.current);
    const timeout = setTimeout(()=> {
      setAnchorEl(null);
      clearTimeout(timeout);
    }, 3000);
  }, [infoRef]);

  return (
    <ChatLayout theme={theme}>
      {
        ({
          isMobile,
          isTablet,
          width,
          height,
          minHeight,
          minWidth,
          ...others
        }) => (

          <Grid container spacing={1} >
            {
              !(isMobile || isTablet) && (
                <Grid item xs={12} md={2}>
                  <ChatProfile 
                    avatarSize={1}
                    userName={SUBSCRIBER.name}
                    isOnline={isOnline}
                    settings={
                      {
                        title:'RULES',
                        content:[...conversationSettings.filter((data) => data.slug != 'response-time'), {
                          name: conversationSettings.find(data => data.slug === 'response-time')?.name,
                          value: convertSecondsToTime(conversationSettings.find(data => data.slug === 'response-time')?.value ?? 0),
                        }]
                      }
                    }
                  />
                </Grid>
              )
            }
            <Grid item xs={12} md={(isMobile || isTablet) ? 12: 8} lg={(isMobile || isTablet) ? 12: 8}>
              <Box 
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: 'inherit',
                }}
              >
                <Paper
                  sx={{
                    border: '1px solid #e0e0e0'
                  }}
                >
                  <Toolbar>
                    <Grid container justifyContent={'space-between'} alignItems={'center'}>
                      { (isMobile || isTablet) && (
                        <Tooltip arrow title={isOnline ? 'Online' : 'Offline'}>
                          <CircleIcon fontSize='small' sx={{color:isOnline ? '#00e676': '#ff1a1a' }}/>          
                        </Tooltip>
                      )}
                      <Typography flexGrow={1}>
                        Chat History
                        {(isMobile || isTablet) && (
                          <IconButton>
                            <Tooltip arrow title={'Conversation rules'}>
                              <InfoIcon ref={infoRef} fontSize='small' onClick={hanldeOnClickHelp}/>          
                            </Tooltip>
                          </IconButton>
                        )}
                        <Popper
                          open={Boolean(anchorEl) && (isMobile || isTablet)}
                          anchorEl={anchorEl}
                          placement={'right-start'}
                          position={'absolute'}
                          sx={{
                            background:'grey',
                            borderRadius:'4px',
                            zIndex:9999,
                          }}
                        >
                          <Box p={1}>
                            <Typography>Rules</Typography>
                            <Divider/>
                            {
                              conversationSettings?.map((settings,index) => {
                                let name = settings?.name;
                                let value = settings?.value;
                                return(
                                  <Box>
                                    <Typography key={`conversation-settings-${index}`}>{name} : {value}</Typography>
                                  </Box>

                                )
                              })
                            }

                          </Box>
                        </Popper>
                      </Typography>
                      <ChatTimer 
                        initialSeconds={countdownTime} 
                        onTimeOut={handleOnTimeOut}
                        isTablet={isTablet}
                        isMobile={isMobile}
                        totalMessages={totalMessages}
                        remainingMessages={remainingMessages}
                      />
                    </Grid>
                  </Toolbar>
                </Paper>
                <Paper
                  sx={{
                    display: 'flex',
                    overflowY: 'scroll',
                    overflowX: 'hidden',
                    p: 2,
                    height: height - 194,
                    border: '1px solid #e0e0e0',
                    // pb: 50
                  }}
                >
                  <Box flexGrow={1} ref={scrollRef}>
                     <Box display={'flex'} justifyContent={'center'} alignItems={'center'}>
                      <Chip  sx ={{background:'yellow', color: '#000'}} label={formatDate(new Date())} height={'100vh'}/>
                    </Box>
                    
                    {
                      messages?.map((message, index) => {
                        return (
                          <ChatContainer
                            theme={theme} 
                            isMobile={isMobile}
                            isTablet={isTablet}
                            key={`chat-box-${index}`} 
                            conversation={message} 
                          />
                        );
                      })
                    }
                    { isLoading && (<Typography >Typing...</Typography>)}
                    <Box mt ={5} mb={5} display={'flex'} justifyContent={'center'} alignItems={'center'}></Box>
                  </Box>
                </Paper>
                <Box
                  sx={{
                    flexShrink: 0,
                    position: 'sticky',
                    bottom: 0,
                    border: '1px solid #e0e0e0'
                  }}
                >
                  <ChatText
                    minCharacters={getSetting('minimum-characters', conversationSettings)}
                    maxCharacters={getSetting('maximum-characters', conversationSettings)}
                    disabled={isLoading || isChatDone  }
                    value={userResponse}
                    onChange={(value) => setUserResponse(value)}
                    onSubmit={handleOnTriggerTextArea}
                  />
                </Box>
            </Box>
          </Grid>
          {
            !(isMobile || isTablet) && (
              <Grid item xs={12} md={2} lg={2}>
                <ChatProfile
                  avatarSize={1}
                  userName={messengerName ?? PERSONA.name}
                  settings={
                    {
                      title:'STATUS',
                      content:[
                        {name:'Remaining Messages',value: (remainingMessages ?? 0) - totalMessages },
                        {name:' Total Messages',value: totalMessages},
                      ]
                    }
                  } 
                />
              </Grid>
            )
          }
        </Grid>
        )
      } 
    </ChatLayout>
  )
}

export default ChatSimulator