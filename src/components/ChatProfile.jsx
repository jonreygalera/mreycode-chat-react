import { Avatar, Badge, Box, Chip, Divider, Grid, Tooltip, Typography } from '@mui/material';
import React, { Fragment } from 'react'

const HIDDEN_SETTINGS = [
  'message-type'
];


const ChatProfile = (props) => {
  const {
    userName = null,
    settings = null,
    isOnline = true,
  } = props;

  return (
    <Box>
      <Box
        p={2}
        display={'flex'}
        flexDirection={'column'}
        justifyContent={'center'}
        alignItems={'center'}
      >
        <Tooltip arrow title={isOnline ? 'Online': 'Offline'}>
          <Badge 
            color={isOnline ? 'success': 'secondary'}
            overlap="circular" 
            variant="dot"
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
          >
            <Avatar
            />
          </Badge>
        </Tooltip>
        
        <Box 
          maxWidth={150}
          overflow='hidden'
          textOverflow='ellipsis'
          whiteSpace='nowrap'
        >
          <Typography noWrap>{userName}</Typography>
        </Box>
      </Box>
      <Divider/>
      {
        Boolean(settings) && (
          <Box
            sx={{
              p: 1
            }}
          >
            <Typography  variant='h5'>
              {settings?.title}
            </Typography>
            <Divider/>

            {settings?.content?.map((data,index) => (
              <Fragment>
                {
                 !(HIDDEN_SETTINGS.includes(data?.slug)) && (
                   <Grid sx={{display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center'}} key={`setting-content-${index}`} mt={1} >
                   {<Typography noWrap><strong>{data?.name}</strong></Typography>}
                   <Tooltip arrow title={data?.name}>
                     <Chip label={data?.value}/>
                   </Tooltip>
                 </Grid>
                 )
                }
              </Fragment>
            ))}
            <Divider/>
          </Box>
        )
      }
    </Box>
  );
}

export default ChatProfile