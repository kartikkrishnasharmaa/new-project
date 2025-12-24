import React, { useEffect, useState } from 'react';

const App = () => {
  const [joke, setJoke] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchJoke = () => {
    setLoading(true);
    fetch('https://sv443.net/jokeapi/v2/joke/Programming?type=single')
      .then((res) => res.json())
      .then((data) => {
        setJoke(data.joke || 'No joke found');
        setLoading(false);
      })
      .catch(() => {
        setJoke('Failed to fetch joke');
        setLoading(false);
      });
  };

//   useEffect(() => {
//     fetchJoke();},
//  []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>😂 Programming Joke 😂</h2>
        <button onClick={fetchJoke} style={styles.button}>
        Get Another Joke
      </button>
      {loading ? (
        <p style={styles.loading}>Loading...</p>
      ) : (
        <p style={styles.joke}>{joke}</p>
      )}
    
    </div>
  );
};

// Inline styles for better readability
const styles = {
  container: {
    fontFamily: 'sans-serif',
    textAlign: 'center',
    padding: '2rem',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  joke: {
    fontSize: '1.4rem',
    margin: '1rem auto',
    maxWidth: '600px',
  },
  loading: {
    color: 'orange',
  },
  button: {
    marginTop: '1rem',
    padding: '10px 20px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
};

export default App;

