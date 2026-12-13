import React, { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { getAgents } from './valorantSlicer';
import styles from './ValorantComponent.module.css';
import { useTranslation } from 'react-i18next';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { config } from '../../app/config';
import type { Agent } from './agent';

// Register ScrollTrigger and useGSAP once before using them
gsap.registerPlugin(ScrollTrigger, useGSAP);



// Use export here, do not export as default, to allow for better tree shaking and easier testing
export const ValorantAgentComponent: React.FC = () => {

    // Ref for the outer stage container that gets pinned to the viewport while scrolling
const stageRef = useRef<HTMLDivElement | null>(null);

// Ref array holding each stacked card <div> (img + h3 + p) so GSAP can animate them
const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const agents = useAppSelector((state) => state.agentList.agents);

    const dispatch = useAppDispatch();
    
    // using HTMLInputElement in a Component with TypeScript
    const inputRef = useRef<HTMLInputElement>(null);

    // localization hook from react-i18next
    const { t } = useTranslation();

    useEffect(() => {
        dispatch(getAgents());
    }, [dispatch]);

    useGSAP(
        () => {
    // Remove any null entries (in case items were removed or re-rendered)
    const cards = cardRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );

    // Bail out safely if the stage isn't mounted yet or there are no agents loaded
    if (!stageRef.current || cards.length === 0) return;

    // Initial state: hide all cards and shift them slightly down (24px)
    gsap.set(cards, { autoAlpha: 0, y: 24 });

    // Make the first card visible and centered right away
    gsap.set(cards[0], { autoAlpha: 1, y: 0 });

    // No scroll switching needed if there's only 1 item
    if (cards.length <= 1) return;

    // Create a master timeline controlled directly by the user's scroll position
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stageRef.current, // Element that triggers and gets pinned
        start: "top top",          // Pin when top of stage hits top of viewport
        end: `+=${cards.length * 450}`, // Total vertical scroll distance allocated to stepping through items
        pin: true,                 // Lock stage in place while scrolling through the timeline
        scrub: 1,                  // Smoothly link animation progress to scroll (1s catch-up smoothing; use `true` for instant)
      },
    });

    // Build transitions from card `i` to card `i + 1` one by one
    for (let i = 0; i < cards.length - 1; i++) {
      tl.to(cards[i], {
        autoAlpha: 0,              // Fade out + set visibility: hidden when done
        y: -24,                    // Slide current card slightly upward as it exits
        duration: 0.5,             // Relative weight of this step inside the timeline
        ease: "power2.inOut",
      }).to(
        cards[i + 1],
        {
          autoAlpha: 1,            // Set visibility: visible + fade in next card
          y: 0,                    // Settle next card into its resting position
          duration: 0.5,
          ease: "power2.inOut",
        },
        "<0.15"                    // Overlap slightly (0.15 units after previous tween starts) for a smoother crossfade
      );
    }
  },
  {
    scope: stageRef,               // Scopes selectors/cleanup to stageRef and auto-reverts on unmount
    dependencies: [agents.length], // Re-run setup if the loaded agents array changes length
  }
    );

    // Only log in development mode
    if(config.isDev) {
        console.log('SampleComponent rendered in development mode');
    }

    return (
       <div ref={stageRef} style={{ position: "relative", height: "100vh" }}>
            {agents.map((agent, i) => (
                <div className={styles.mainDivAgent}
                key={agent.uuid}
                ref={(el) => {
                    // Store each card DOM node by index
                    cardRefs.current[i] = el;
                }}
                // `position: absolute; inset: 0` stacks every card in the exact same spot
                style={{ position: "absolute", inset: 0 }}
                >
                <img src={agent.displayIcon} alt={agent.displayName} />
                <h3>{agent.displayName}</h3>
                <p>{agent.description}</p>
                </div>
            ))}
</div>
    );
};

