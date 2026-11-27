import {  FiExternalLink } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/portfolio";
import { FaSpotify } from "react-icons/fa";

const board = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

export default function Chess() {
  return (
    <section className="section section-chess" id="chess">
      <div className="content-wrap">
        <SectionHeading
          number="06"
          eyebrow="Beyond the screen"
          title={
            <>
              A little strategy
              <br />
              <em>goes a long way.</em>
            </>
          }
          description="When I step away from code, I enjoy playing chess and listening to music. Chess keeps me patient, curious, and comfortable thinking a few moves ahead."
        />
        <div className="chess-feature reveal">
          <div className="chess-copy">
            <span className="chess-overline">THE BOARD IS YOURS</span>
            <h3>
              Let’s play
              <br />
              <em>chess.</em>
            </h3>
            <p>
              Challenge me to a game. Find my profile, check out my games, and
              let’s see what happens after the opening move.
            </p>
            <div className="chess-profile-row">
              <span>
                <strong>suprimbhattarai</strong>
                <small>Chess.com profile</small>
              </span>
            </div>
            <a
              className="button button-light"
              href={profile.chess}
              target="_blank"
              rel="noreferrer"
            >
              Find me on Chess.com <FiExternalLink />
            </a>
            <span className="chess-subnote">
              A hobby in patience, patterns, and planning.
            </span>
          </div>
          <div
            className="chess-board-wrap"
            aria-label="Chess board illustration in the starting position"
          >
            <div className="board-top-label">
              <span>WHITE TO MOVE</span>
              <span>♞ &nbsp; 64 SQUARES</span>
            </div>
            <div className="chess-board">
              {board.map((row, rowIndex) =>
                row.map((piece, colIndex) => {
                  const light = (rowIndex + colIndex) % 2 === 0;
                  const isWhite = rowIndex > 5;
                  return (
                    <div
                      className={`chess-square ${light ? "square-light" : "square-dark"}`}
                      key={`${rowIndex}-${colIndex}`}
                    >
                      {piece && (
                        <span
                          className={isWhite ? "piece-white" : "piece-black"}
                        >
                          {piece}
                        </span>
                      )}
                      {colIndex === 0 && (
                        <small className="rank-label">{8 - rowIndex}</small>
                      )}
                      {rowIndex === 7 && (
                        <small className="file-label">
                          {"abcdefgh"[colIndex]}
                        </small>
                      )}
                    </div>
                  );
                }),
              )}
            </div>
            <div className="board-bottom-label">
              <span>OPENING POSITION</span>
            </div>
          </div>
        </div>
        <div className="hobby-strip music-strip reveal">
          <div className="music-art" aria-hidden="true">
            <div className="vinyl-record">
              <div className="vinyl-center">
                <FaSpotify />
              </div>
            </div>

            <div className="music-equalizer">
              {[14, 23, 11, 29, 18, 25, 12].map((height, i) => (
                <span key={i} style={{ "--bar-height": `${height}px` }} />
              ))}
            </div>
          </div>

          <div className="music-info">
            <span className="music-label">LIFE SOUNDS BETTER WITH MUSIC</span>
            <strong>Another thing I love? Music.</strong>
            <p>
              I enjoy discovering new songs, listening to different genres, and
              creating playlists for every mood. Come explore my music world!
            </p>
          </div>

          <a
            href="https://open.spotify.com/user/th7zdpbegkhmmwcdg9rmex4se"
            target="_blank"
            rel="noopener noreferrer"
            className="spotify-follow"
          >
            <FaSpotify />
            <span>Follow on Spotify</span>
            <FiExternalLink />
          </a>
        </div>
      </div>
    </section>
  );
}
