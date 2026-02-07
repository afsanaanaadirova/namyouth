import React,{useEffect} from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { NavLink } from 'react-router-dom'

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  (function () {
    var i, e, d = document, s = "script"; i = d.createElement("script"); i.async = 1; i.charset = "UTF-8";
    i.src = "https://cdn.curator.io/published/7772c9cf-4b46-4098-86dc-4b05921b6509.js";
    e = d.getElementsByTagName(s)[0]; e.parentNode.insertBefore(i, e);
  })();
  (function () {
    var i, e, d = document, s = "script"; i = d.createElement("script"); i.async = 1; i.charset = "UTF-8";
    i.src = "https://cdn.curator.io/published/020a97d2-ec52-4ebd-801a-734620a9e26c.js";
    e = d.getElementsByTagName(s)[0]; e.parentNode.insertBefore(i, e);
  })();
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box>
          <div>{children}</div>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <div className='flex items-center justify-between pb-[48px]'><h4 className='font-bold text-[44px] text-[#202021] max-[768px]:text-[18px]'>Social Media Feed</h4> <NavLink className="border-b-[1px] pb-[6px] text-[16px] max-[768px]:text-[13px]">See more</NavLink></div>
      <Box sx={{ width: '100%' }} className="tab-panel">
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="Twitter" className="px-[17px] py-[22px] max-[768px]:py-[9px] max-[768px]:text-[12px] border-solid border-[#202020]" {...a11yProps(0)} />
            <Tab label="Instagram" className="px-[17px] py-[22px] border-solid border-[#202020]" {...a11yProps(1)} />
          </Tabs>
        </Box>
        <TabPanel value={value} index={0} className="pt-[38px]">
          <div id="curator-feed-default-feed-layout"></div>
        </TabPanel>
        <TabPanel value={value} index={1} className="pt-[38px]">
          <div id="curator-feed-new-feed-layout"></div>
        </TabPanel>
      </Box>
    </>
  );
}
