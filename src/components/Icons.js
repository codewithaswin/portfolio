import React from 'react'

export const CircularText = ({ className, ...rest }) => (
    <svg viewBox="0 0 400 400" width="400" height="400" xmlns="http://www.w3.org/2000/svg" className={className} {...rest}>
        <defs>
            <path id="circlePath" d="M 200, 200 m -150, 0 a 150,150 0 1,1 300,0 a 150,150 0 1,1 -300,0" />
        </defs>
        <g>
            <use href="#circlePath" fill="none" />
            <text className="fill-current text-sm font-bold tracking-widest uppercase">
                <textPath href="#circlePath" textLength="940">
                    Python Developer • Full Stack • Django Expert •
                </textPath>
            </text>
        </g>
    </svg>
)
