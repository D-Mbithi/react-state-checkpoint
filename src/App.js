import './App.css';
import React from 'react';

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            fullName:'dennis mbithi',
            bio:'A passionate developer with a love for coding and problem-solving.',
            imgSrc:'https://avatars.githubusercontent.com/u/10000000?v=4',
            profession:'Software Developer',
            showProfile: false,
            interval: 0
        };
    }
    componentDidMount() {
        this.intervalId = setInterval(() => {
            this.setState(prevState => ({
                interval: prevState.interval + 1
            }));
        }, 1000);
    }

    componentWillUnmount() {
        clearInterval(this.intervalId);
    }

    render() {
        const fontStyle = {
            fontWeight: 'bold',
            fontSize: '4rem',
            color: 'gray',
            textTransform: 'uppercase',
        }

        const buttonStyle = {
            backgroundColor: 'blue',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
        }

        const showProfile = () => {
            this.setState({ showProfile: !this.state.showProfile });
        }
        return (
          <div className="App">
            <header className="App-header">
                {
                    this.state.showProfile && (
                        <div>
                            <h1 style={fontStyle}>{this.state.fullName}</h1>
                            <img src={this.state.imgSrc} alt="Profile" />
                            <p>{this.state.bio}</p>
                            <h2>{this.state.profession}</h2>
                            <p>{this.state.interval}</p>
                        </div>)
                }
                <button style={buttonStyle} onClick={showProfile}>Show Profile</button>
            </header>
          </div>
        );
    }
}

export default App;
