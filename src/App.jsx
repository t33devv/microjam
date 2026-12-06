import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Jams from './pages/Jams'
import HoF from './pages/HoF'
import Team from './pages/Team'
import Voting from './pages/Voting'
import VotingResults from './pages/VotingResults'
import NotFound from './pages/NotFound'
import DiscordRedirect from './pages/DiscordRedirect'
import Admin from './pages/Admin'
import ItchCallback from './pages/ItchCallback'
import JamVote from './pages/JamVote'
import JamResults from './pages/JamResults'
import Sponsors from './pages/Sponsors'
import MoreEditions from './pages/MoreEditions'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jams" element={<Jams />} />
        <Route path="/hof" element={<HoF />} />
        <Route path="/team" element={<Team />} />
        <Route path="/voting" element={<Voting />} />
        <Route path="/voting/results" element={<VotingResults />} />
        <Route path="/discord" element={<DiscordRedirect />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/auth/itch/callback" element={<ItchCallback />} />
        <Route path="/jam/:id/vote" element={<JamVote />} />
        <Route path="/jam/:id/results" element={<JamResults />} />
        <Route path="/sponsors" element={<Sponsors />} />
        <Route path="/more-editions" element={<MoreEditions />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App