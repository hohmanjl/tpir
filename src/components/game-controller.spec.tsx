import {getBidWinners} from "./game-controller";

describe("getBidWinners", () => {
  test("with no bids", () => {
    expect(getBidWinners([], 10)).toEqual([]);
  });

  test("with one bid", () => {
    expect(getBidWinners([2], 10)).toEqual([
      {
        amount: 2,
        distance: 8,
        player: 1,
      },
    ]);
  });

  test("with two bids", () => {
    expect(getBidWinners([1, 2], 10)).toEqual([
      {
        amount: 2,
        distance: 8,
        player: 2,
      },
    ]);
  });

  test("with many bids", () => {
    expect(getBidWinners([1, 2, 3, 4, 5, 6, 7], 10)).toEqual([
      {
        amount: 7,
        distance: 3,
        player: 7,
      },
    ]);
  });

  test("all bust", () => {
    expect(getBidWinners([11, 12], 10)).toEqual([]);
  });

  test("some busts", () => {
    expect(getBidWinners([11, 11, 9], 10)).toEqual([
      {
        amount: 9,
        distance: 1,
        player: 3,
      },
    ]);
  });

  test("tied winners", () => {
    expect(getBidWinners([9, 11, 11, 9], 10)).toEqual([
      {
        amount: 9,
        distance: 1,
        player: 1,
      },
      {
        amount: 9,
        distance: 1,
        player: 4,
      },
    ]);
  });

  test("exact bid", () => {
    expect(getBidWinners([10, 1], 10)).toEqual([
      {
        amount: 10,
        distance: 0,
        player: 1,
      },
    ]);
  });
});
