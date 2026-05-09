import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import ForumList from './ForumList';
import ForumThreadView from './ForumThread';
import ForumCreate from './ForumCreate';

export default function ForumApp() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<ForumList />} />
        <Route path="/new" element={<ForumCreate />} />
        <Route path="/thread/:id" element={<ForumThreadView />} />
      </Routes>
    </HashRouter>
  );
}
