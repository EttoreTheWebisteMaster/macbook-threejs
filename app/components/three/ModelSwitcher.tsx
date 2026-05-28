import { PresentationControls } from '@react-three/drei';
import { useRef } from 'react';
import { Group } from 'three';
import MackbookModel16 from '../models/Macbook-16';
import MackbookModel14 from '../models/Macbook-14';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;

const fadeMashes = (group: any, opacity: any) => {
    if (!group) return;

    group.traverse((child: any) => {
        if (child.isMesh) {
            child.material.transparent = true;
            gsap.to(child.material, { opacity, duration: ANIMATION_DURATION });
        }
    });
}

const moveGroup = (group: any, x: any) => {
    if (!group) return;

    gsap.to(group.position, { x, duration: ANIMATION_DURATION });
}

export default function ModelSwitcher({ scale, isMobile }: { scale: number; isMobile: boolean }) {
    const smallMackbookRef = useRef<Group>(null);
    const largeMackbookRef = useRef<Group>(null);

    const showLargeMackbook = scale === 0.08 || scale === 0.05;

    useGSAP(() => {
        if (showLargeMackbook) {
            moveGroup(smallMackbookRef.current, -OFFSET_DISTANCE);
            moveGroup(largeMackbookRef.current, 0);

            fadeMashes(smallMackbookRef.current, 0);
            fadeMashes(largeMackbookRef.current, 1);
        } else {
            moveGroup(smallMackbookRef.current, 0);
            moveGroup(largeMackbookRef.current, OFFSET_DISTANCE);

            fadeMashes(smallMackbookRef.current, 1);
            fadeMashes(largeMackbookRef.current, 0);
        }
    }, [scale])

    const controlsConfig = {
        snap: true,
        speed: 1,
        zoom: 1,
        config: { mass: 1, tension: 0, friction: 26 },
    };

    return (
        <>
            <PresentationControls { ...controlsConfig }>
                <group ref={largeMackbookRef}>
                    <MackbookModel16 scale={isMobile ? 0.05 : 0.08} />
                </group>
            </PresentationControls>
            
            <PresentationControls { ...controlsConfig }>
                <group ref={smallMackbookRef}>
                    <MackbookModel14 scale={isMobile ? 0.03 : 0.06} />
                </group>
            </PresentationControls>
        </>
    );
}