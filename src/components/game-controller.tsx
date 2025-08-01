import React from "react";

export type Bid = {
  distance: number;
  player: number;
  amount: number;
};

export function getBidWinners(playerBids: number[], itemPrice: number): Bid[] {
  /*
   * From an arbitrary number of bid participants get the winners which can
   * include ties. Avoid if statements to reduce cyclomatic complexity and
   * solve mostly by filtering and sorting.
   */
  const potentialWinners = playerBids.reduce(
    (acc: Bid[], amount: number, player: number) => {
      // Change delta to distance so it's more intuitive when looking at potential
      // winners. Potential winners will be a positive number closest to zero.
      const distance = itemPrice - amount;
      if (distance < 0) {
        // Bid bust.
        return acc;
      }

      // We have potential wining bids. It must be the max of all remaining bids or equal
      // to an existing bid (tie).
      // Shift 0-indexed playerNum to 1-indexed playerNum (more intuitive).
      acc.push({distance, player: player + 1, amount});

      return acc;
    },
    [],
  );

  // Sorted descending. Winners are at the head.
  const potentialWinnersSorted = potentialWinners.toSorted((a: Bid, b: Bid) => {
    return a.distance - b.distance;
  });

  let winningBid: number = null;
  const winners = potentialWinnersSorted.reduce((acc: Bid[], bid: Bid) => {
    // Initialize the winning bid for comparison later.
    if (winningBid === null) {
      winningBid = bid.amount;
    }

    // If bids match the winning bid, they are tied and will be added on L50.
    // If not they are rejected.
    if (bid.amount === winningBid) {
      acc.push(bid);
    }

    return acc;
  }, []);

  return winners;
}

export function WinningBidMeta({winningBid}: {winningBid: Bid}) {
  const amount = winningBid.amount.toFixed(2);
  const distance = winningBid.distance.toFixed(2);

  if (distance === "0.00") {
    return <div>The winning bid was ${amount}. An exact match!</div>;
  }

  return (
    <div>
      The winning bid was ${amount} within ${distance} of the real price!
    </div>
  );
}

export function DisplayWinners({bidWinners}: {bidWinners: Bid[] | null}) {
  if (bidWinners === null) {
    return null;
  }

  if (bidWinners.length === 0) {
    return <div>Womp, womp! Nobody won!</div>;
  }

  const bidWinner = bidWinners[0];
  if (bidWinners.length > 1) {
    return (
      <div>
        Wow there was a tie!
        <WinningBidMeta winningBid={bidWinner} />
        {bidWinners.map((b: Bid, i: number) => {
          return <div key={i}>Player {b.player} wins!</div>;
        })}
      </div>
    );
  }

  return (
    <div>
      <WinningBidMeta winningBid={bidWinner} />
      <div>Player {bidWinner.player} wins!</div>
    </div>
  );
}

class GameController extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      itemIndex: 0,
      bidWinners: null,
    };

    this.player1 = {
      name: "Player 1",
    };
    this.player2 = {
      name: "Player 2",
    };

    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const {itemIndex} = this.state;

    const {appState} = this.props;
    const bidItem = appState.bidItems[itemIndex];
    const formBids = Array.from(e.target.elements.playerBid).map(
      (el: HTMLInputElement) => parseFloat(el.value),
    );
    const bidWinners = getBidWinners(formBids, bidItem.price);

    this.setState({bidWinners});
  }

  render() {
    const {itemIndex, bidWinners} = this.state;
    const {appState} = this.props;
    const bidItem = appState.bidItems[itemIndex];

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <div>Bidding On {bidItem.name}</div>
          <div>Please guess the price!</div>
          <table>
            <tbody>
              <tr>
                <td>{this.player1.name}</td>
                <td>{this.player2.name}</td>
              </tr>
              <tr>
                <td>
                  <input
                    name="playerBid"
                    type="number"
                    step="0.01"
                  ></input>
                </td>
                <td>
                  <input
                    name="playerBid"
                    type="number"
                    step="0.01"
                  ></input>
                </td>
              </tr>
            </tbody>
          </table>
          <div>
            <button>Submit</button>
          </div>
          <DisplayWinners bidWinners={bidWinners} />
        </form>
      </div>
    );
  }
}

export default GameController;
