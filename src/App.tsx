import ChallengeCard from "./components/challenge.card";
import HistoryList from "./components/HistoryList";
import StreakCard from "./components/streakCard";
import CategoryFilter from "./components/categoryFilter";
import Header from "./components/header";
import Footer from "./components/footer";
function App() {
  return (
    <>
      <Header streak={5} />

      <ChallengeCard />
      <StreakCard />
      <CategoryFilter />
      <HistoryList />
      <Footer/>
    </>
  );
}

export default App;

