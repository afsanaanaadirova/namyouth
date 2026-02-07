import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

export default function SocialMedia() {
  const [selectedTab, setSelectedTab] = useState(0);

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
    <div>
      <Tabs onSelect={(index) => setSelectedTab(index)}>
        <TabList>
          <Tab>Twitter</Tab>
          <Tab>Instagram</Tab>
        </TabList>
        <TabPanel>
          {selectedTab === 0 && (
            <div id="curator-feed-default-feed-layout"></div>
          )}
        </TabPanel>
        <TabPanel>
          {selectedTab === 1 && (<div id="curator-feed-new-feed-layout"></div>
          )}
        </TabPanel>
      </Tabs>
    </div>
  );
}
