import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles, theme } from './styles/GlobalStyles';
import { WalletProvider } from './context/WalletContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Collection from './pages/Collection';
import NFTDetail from './pages/NFTDetail';
import Launch from './pages/Launch';
import ListNFT from './pages/ListNFT';
import Activity from './pages/Activity';
import Drops from './pages/Drops';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <WalletProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/collection/:id" element={<Collection />} />
            <Route path="/collection/:id/nft/:nftId" element={<NFTDetail />} />
            <Route path="/launch" element={<Launch />} />
            <Route path="/list" element={<ListNFT />} />
            <Route path="/my-nfts" element={<Profile />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/drops" element={<Drops />} />
            <Route path="/drops/:id" element={<Drops />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </WalletProvider>
    </ThemeProvider>
  );
}
