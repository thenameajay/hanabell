import React, { useState, useEffect } from 'react';
import './App.css'
import Clock from './Components/Clock';
import Bookmarks from './Components/Bookmarks';
import Thoughts from './Components/Thoughts';
import BackgroundManager from './Components/BackgroundManager';
import { openDB } from 'idb';
import ApiTester from './Components/ApiTester';

const DB_NAME = 'backgroundDB';
const STORE_NAME = 'backgrounds';

const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });
};

function App() {
  const [videoURL, setVideoURL] = useState(null);
  const [bgSrc, setBgSrc] = useState(null);
  const [apiTesterMounted, setApiTesterMounted] = useState(false);
  const [showBackgroundManager, setShowBackgroundManager] = useState(false);
  useEffect(() => {
    const loadBG = async () => {
      const db = await initDB();
      const blob = await db.get(STORE_NAME, 'background');

      if (blob?.type === 'video/mp4' || blob?.type == 'video/webm') {
        setVideoURL(URL.createObjectURL(blob));
        setBgSrc(null);
      } else if (blob?.type.startsWith('image/')) {
        setBgSrc(URL.createObjectURL(blob));
        setVideoURL(null);
      }
    };
    loadBG();
  }, []);

  return (
    <>
      <div id='outer-container' style={{ backgroundImage: `url(${bgSrc ? bgSrc : null})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>

        {videoURL ?
          <video
            src={videoURL}
            autoPlay
            loop
            muted
            playsInline
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: -1,
            }}
          /> : null}

        <div id='left-container'>
          <Clock />
          <Thoughts />
        </div>
        <div id='right-container'>
          {
            apiTesterMounted ? (
              <div id='api-tester-outer-div'>
                <ApiTester />
              </div>
            ) :
              <Bookmarks />

          }
          {/* <Bookmarks />

          {apiTesterMounted && (
            <div id='api-tester-outer-div'>
              <ApiTester />
            </div>
          )} */}

          <div id='settings-container'>
            <button className='settings-btn'
              onClick={() => setShowBackgroundManager(true)}
            >
              BG
            </button>
            {showBackgroundManager && (
              <BackgroundManager cancelButton={setShowBackgroundManager} />
            )}

            <button className='settings-btn'
              onClick={() => setApiTesterMounted(!apiTesterMounted)}
            >
              API
            </button>

          </div>
        </div>
      </div>
    </>
  )
}

export default App;
