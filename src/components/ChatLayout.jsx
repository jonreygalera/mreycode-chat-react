import React, { useEffect, useRef, useState, useMemo } from 'react';
import ThemeProvider from '@mui/material/styles/ThemeProvider';
import { themeDark, themeLight } from '../config/theme';
import useWindowSize from '../hooks/useWindowSize';
import { Paper } from '@mui/material';

const getMinSize = (screenSize) => Math.min(screenSize * .8, screenSize);

const ChatLayout = (props) => {
  const ref = useRef(null);
  const { width, height } = useWindowSize();
  const [ parentSize, setParentSize ] = useState({
    width: 599,
    height: 599,
  });

  const [ childrenSize, setChildrenSize ] = useState({
    minHeight: 0,
    minWidth: 0,
  });
  
  const {
    children,
    theme : customTheme,
  } = props;
  const parentComponent = useMemo(() => {
    return parentSize;
  }, [parentSize])

  const isMobile = (parentComponent.width >= 0 && parentComponent.width <= 600);
  const isTablet = (parentComponent.width > 600 && parentComponent.width <= 900);
  
  let minHeight = 599;
  let minWidth = 599;

  if (isMobile) {
    minWidth = getMinSize(parentComponent.width);
    minHeight = getMinSize(parentComponent.height);
  } 

  if (isTablet) {
    minWidth = getMinSize(parentComponent.width);
    minHeight = getMinSize(parentComponent.height);
  }


  useEffect(() => {
    if(!ref) return;
    const target = ref.current;
    const parentElementBCR = target.parentElement.getBoundingClientRect();
    setParentSize({
      width: parentElementBCR.width,
      height: parentElementBCR.height,
    });

  }, [ref, width, height]);

  return (
    <ThemeProvider theme={(typeof customTheme === 'string') ? ((customTheme === 'dark') ? themeDark : themeLight) : customTheme}>
      <Paper
        ref={ref}
        sx={{
          height: parentComponent.height ?? 599,
          width: parentComponent.width ?? 599,
          border: '1px solid #e0e0e0',
          minHeight: getMinSize(parentComponent.height ?? 599),
          minWidth: getMinSize(parentComponent.width ?? 599),
        }}
      >
        {
          children({...childrenSize, ...parentComponent, isMobile, isTablet})
        }
      </Paper>
    </ThemeProvider>
  );
}

export default ChatLayout;
