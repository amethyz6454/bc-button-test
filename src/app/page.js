import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
    return (
        <div className={styles.page}>
            <button type="button" className={styles.btn}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="var(--svg-color)"
                >
                    <g filter="url(#filter0_d_1_40)">
                        <path
                            d="M0 1.25C0 0.84375 0.3125 0.5 0.75 0.5H2.15625C2.84375 0.5 3.46875 0.90625 3.75 1.5H16.5938C17.4062 1.5 18 2.28125 17.7812 3.09375L16.5 7.84375C16.25 8.84375 15.3438 9.5 14.3438 9.5H5.3125L5.5 10.4062C5.5625 10.75 5.875 11 6.21875 11H15.25C15.6562 11 16 11.3438 16 11.75C16 12.1875 15.6562 12.5 15.25 12.5H6.21875C5.15625 12.5 4.21875 11.75 4.03125 10.6875L2.40625 2.21875C2.375 2.09375 2.28125 2 2.15625 2H0.75C0.3125 2 0 1.6875 0 1.25ZM4 15C4 14.4688 4.28125 14 4.75 13.7188C5.1875 13.4375 5.78125 13.4375 6.25 13.7188C6.6875 14 7 14.4688 7 15C7 15.5625 6.6875 16.0312 6.25 16.3125C5.78125 16.5938 5.1875 16.5938 4.75 16.3125C4.28125 16.0312 4 15.5625 4 15ZM14.5 13.5C15.0312 13.5 15.5 13.8125 15.7812 14.25C16.0625 14.7188 16.0625 15.3125 15.7812 15.75C15.5 16.2188 15.0312 16.5 14.5 16.5C13.9375 16.5 13.4688 16.2188 13.1875 15.75C12.9062 15.3125 12.9062 14.7188 13.1875 14.25C13.4688 13.8125 13.9375 13.5 14.5 13.5Z"
                            fill-opacity="0.7"
                            shape-rendering="crispEdges"
                        />
                    </g>
                    <defs>
                        <filter
                            id="filter0_d_1_40"
                            x="0"
                            y="0.5"
                            width="18"
                            height="17.0938"
                            filterUnits="userSpaceOnUse"
                            color-interpolation-filters="sRGB"
                        >
                            <feFlood
                                flood-opacity="0"
                                result="BackgroundImageFix"
                            />
                            <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                            />
                            <feOffset dy="1" />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"
                            />
                            <feBlend
                                mode="normal"
                                in2="BackgroundImageFix"
                                result="effect1_dropShadow_1_40"
                            />
                            <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="effect1_dropShadow_1_40"
                                result="shape"
                            />
                        </filter>
                    </defs>
                </svg>
                Buy Tokens
            </button>
        </div>
    );
}
