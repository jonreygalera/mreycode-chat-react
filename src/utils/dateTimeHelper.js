export const formatToTimeLocaleString = (date) => {
  const localeTime = new Date(date);
  return localeTime.toLocaleTimeString();
};

export const  convertSecondsToTime = (second) => {
  const days = Math.floor(second / (3600 * 24));
  const hours= Math.floor((second % (3600 * 24)) / 3600);
  const minutes = Math.floor((second % 3600) / 60);
  const seconds =  second % 60;

  return (
    
    ` ${ (days !=0) ? `${days.toString().padStart(2, '0')}:` : ''}
        ${hours.toString().padStart(2, '0')}
        :${minutes.toString().padStart(2, '0')}
        :${seconds.toString().padStart(2, '0')
    }
      `
  );
};

export const formatDate = (date) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentDate = date;
  const month = months[currentDate.getMonth()];
  const day = currentDate.getDate();
  const year = currentDate.getFullYear();
  
  const formattedDate = `${month} ${day},${year}`;
  return formattedDate;
};