import { useState } from 'react'

const Button = ({ text, onClick }) => {
  return <button onClick={onClick}>{text}</button>
};

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when dianosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));
  const [mostVotedAnecdote, setMostVotedAnecdote] = useState(0);

  const handleVote = () => {
    const newVotes = [...votes];
    newVotes[selected] += 1;

    let mostVotedAnecdoteCounter = 0;
    let mostVotedAnecdoteIndex = 0;

    newVotes.forEach((counter, index) => {
      if (counter > mostVotedAnecdoteCounter) {
        mostVotedAnecdoteCounter = counter;
        mostVotedAnecdoteIndex = index;
      }
    });

    setVotes(newVotes);
    setMostVotedAnecdote(mostVotedAnecdoteIndex);
  };

  const handleNextAnecdote = () => {
    const newRandomLine = Math.floor(Math.random() * anecdotes.length);
    setSelected(newRandomLine);
  };

  return (
    <>
      <div>
        <h1>Anecdote of the day</h1>
        <div>
          {anecdotes[selected]}
        </div>
        <div>
          has {votes[selected]} votes
        </div>
        <div>
          <Button text="vote" onClick={handleVote} />
          <Button text="next anecdote" onClick={handleNextAnecdote} />
        </div>
      </div>
      <div>
        <h1>Anecdote with most votes</h1>
        <div>
          {anecdotes[mostVotedAnecdote]}
        </div>
        <div>
          has {votes[mostVotedAnecdote]} votes
        </div>
      </div>
    </>

  )
}

export default App