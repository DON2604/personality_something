// Personality Test System
// Inspired by Big Five (OCEAN), MBTI, Attachment Theory, and Social Psychology

export interface Question {
    id: string;
    text: string;
    category: PersonalityDimension;
    reverse?: boolean; // If true, scoring is reversed
}

export type PersonalityDimension =
    | 'openness'
    | 'conscientiousness'
    | 'extraversion'
    | 'agreeableness'
    | 'neuroticism'
    | 'thinking_feeling'
    | 'judging_perceiving'
    | 'attachment_secure'
    | 'attachment_anxious'
    | 'attachment_avoidant'
    | 'social_activity'
    | 'social_depth';

export interface PersonalityScore {
    openness: number; // 0-100
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number; // Lower is better (emotional stability)
    thinkingFeeling: number; // 0 = thinking, 100 = feeling
    judgingPerceiving: number; // 0 = judging, 100 = perceiving
    attachmentSecure: number;
    attachmentAnxious: number;
    attachmentAvoidant: number;
    socialActivity: number; // Preference for many vs few activities
    socialDepth: number; // Preference for deep vs casual relationships
}

export interface PersonalityProfile {
    scores: PersonalityScore;
    type: string;
    description: string;
    strengths: string[];
    idealSocialCircle: string;
    compatibilityFactors: string[];
}

export const questions: Question[] = [
    // OPENNESS (Big Five)
    {
        id: 'O1',
        text: 'I enjoy exploring new ideas and concepts, even if they challenge my beliefs',
        category: 'openness'
    },
    {
        id: 'O2',
        text: 'I appreciate art, music, and creative expression',
        category: 'openness'
    },
    {
        id: 'O3',
        text: 'I prefer sticking to familiar routines and traditions',
        category: 'openness',
        reverse: true
    },
    {
        id: 'O4',
        text: 'I love learning about different cultures and perspectives',
        category: 'openness'
    },
    {
        id: 'O5',
        text: 'I have a vivid imagination and enjoy abstract thinking',
        category: 'openness'
    },
    {
        id: 'O6',
        text: 'I prefer practical, conventional approaches over novel ones',
        category: 'openness',
        reverse: true
    },

    // CONSCIENTIOUSNESS (Big Five)
    {
        id: 'C1',
        text: 'I always complete tasks on time and keep my commitments',
        category: 'conscientiousness'
    },
    {
        id: 'C2',
        text: 'I have a detailed plan for achieving my long-term goals',
        category: 'conscientiousness'
    },
    {
        id: 'C3',
        text: 'I often procrastinate and struggle with organization',
        category: 'conscientiousness',
        reverse: true
    },
    {
        id: 'C4',
        text: 'I pay attention to small details and strive for perfection',
        category: 'conscientiousness'
    },
    {
        id: 'C5',
        text: 'I am reliable and others can count on me',
        category: 'conscientiousness'
    },
    {
        id: 'C6',
        text: 'I tend to be spontaneous and go with the flow',
        category: 'conscientiousness',
        reverse: true
    },

    // EXTRAVERSION (Big Five)
    {
        id: 'E1',
        text: 'I feel energized after spending time in large social gatherings',
        category: 'extraversion'
    },
    {
        id: 'E2',
        text: 'I actively seek out social interactions and new connections',
        category: 'extraversion'
    },
    {
        id: 'E3',
        text: 'I prefer quiet evenings alone or with one close friend',
        category: 'extraversion',
        reverse: true
    },
    {
        id: 'E4',
        text: 'I am comfortable being the center of attention',
        category: 'extraversion'
    },
    {
        id: 'E5',
        text: 'I start conversations with strangers easily',
        category: 'extraversion'
    },
    {
        id: 'E6',
        text: 'I need time alone to recharge after social activities',
        category: 'extraversion',
        reverse: true
    },

    // AGREEABLENESS (Big Five)
    {
        id: 'A1',
        text: 'I naturally empathize with others and feel their emotions',
        category: 'agreeableness'
    },
    {
        id: 'A2',
        text: 'I prioritize harmony and avoid conflicts whenever possible',
        category: 'agreeableness'
    },
    {
        id: 'A3',
        text: 'I am competitive and focus on winning rather than cooperation',
        category: 'agreeableness',
        reverse: true
    },
    {
        id: 'A4',
        text: 'I go out of my way to help others, even at personal cost',
        category: 'agreeableness'
    },
    {
        id: 'A5',
        text: 'I trust people easily and assume good intentions',
        category: 'agreeableness'
    },
    {
        id: 'A6',
        text: 'I believe in being direct and honest, even if it hurts feelings',
        category: 'agreeableness',
        reverse: true
    },

    // NEUROTICISM / EMOTIONAL STABILITY (Big Five)
    {
        id: 'N1',
        text: 'I often worry about things that might go wrong',
        category: 'neuroticism'
    },
    {
        id: 'N2',
        text: 'I remain calm and composed in stressful situations',
        category: 'neuroticism',
        reverse: true
    },
    {
        id: 'N3',
        text: 'My mood changes frequently throughout the day',
        category: 'neuroticism'
    },
    {
        id: 'N4',
        text: 'I handle criticism well without taking it personally',
        category: 'neuroticism',
        reverse: true
    },
    {
        id: 'N5',
        text: 'I often feel anxious or stressed',
        category: 'neuroticism'
    },
    {
        id: 'N6',
        text: 'I bounce back quickly from setbacks',
        category: 'neuroticism',
        reverse: true
    },

    // THINKING vs FEELING (MBTI dimension)
    {
        id: 'TF1',
        text: 'I make decisions based on logic and objective analysis',
        category: 'thinking_feeling',
        reverse: true
    },
    {
        id: 'TF2',
        text: 'I consider how my decisions will affect others emotionally',
        category: 'thinking_feeling'
    },
    {
        id: 'TF3',
        text: 'I value truth and fairness over maintaining harmony',
        category: 'thinking_feeling',
        reverse: true
    },
    {
        id: 'TF4',
        text: 'I rely on my gut feelings when making important choices',
        category: 'thinking_feeling'
    },

    // JUDGING vs PERCEIVING (MBTI dimension)
    {
        id: 'JP1',
        text: 'I prefer to have everything planned and scheduled in advance',
        category: 'judging_perceiving',
        reverse: true
    },
    {
        id: 'JP2',
        text: 'I like to keep my options open and adapt as situations change',
        category: 'judging_perceiving'
    },
    {
        id: 'JP3',
        text: 'I feel stressed when things are disorganized or unplanned',
        category: 'judging_perceiving',
        reverse: true
    },
    {
        id: 'JP4',
        text: 'I enjoy spontaneity and making last-minute decisions',
        category: 'judging_perceiving'
    },

    // ATTACHMENT STYLE - Secure
    {
        id: 'AS1',
        text: 'I feel comfortable being emotionally close to others',
        category: 'attachment_secure'
    },
    {
        id: 'AS2',
        text: 'I can be independent while maintaining close relationships',
        category: 'attachment_secure'
    },
    {
        id: 'AS3',
        text: 'I trust that my relationships are stable and lasting',
        category: 'attachment_secure'
    },
    {
        id: 'AS4',
        text: 'I communicate my needs clearly in relationships',
        category: 'attachment_secure'
    },

    // ATTACHMENT STYLE - Anxious
    {
        id: 'AA1',
        text: 'I worry that people will abandon or reject me',
        category: 'attachment_anxious'
    },
    {
        id: 'AA2',
        text: 'I need a lot of reassurance that people care about me',
        category: 'attachment_anxious'
    },
    {
        id: 'AA3',
        text: 'I become very distressed when relationships are uncertain',
        category: 'attachment_anxious'
    },
    {
        id: 'AA4',
        text: 'I sometimes feel I care more about relationships than others do',
        category: 'attachment_anxious'
    },

    // ATTACHMENT STYLE - Avoidant
    {
        id: 'AV1',
        text: 'I prefer to maintain emotional distance in relationships',
        category: 'attachment_avoidant'
    },
    {
        id: 'AV2',
        text: 'I feel uncomfortable when people get too close to me',
        category: 'attachment_avoidant'
    },
    {
        id: 'AV3',
        text: 'I highly value my independence and self-sufficiency',
        category: 'attachment_avoidant'
    },
    {
        id: 'AV4',
        text: 'I find it difficult to open up emotionally to others',
        category: 'attachment_avoidant'
    },

    // SOCIAL PREFERENCES - Activity Level
    {
        id: 'SA1',
        text: 'I prefer a busy social calendar with many different activities',
        category: 'social_activity'
    },
    {
        id: 'SA2',
        text: 'I enjoy being part of multiple social groups and communities',
        category: 'social_activity'
    },
    {
        id: 'SA3',
        text: 'I prefer having fewer activities but more meaningful ones',
        category: 'social_activity',
        reverse: true
    },
    {
        id: 'SA4',
        text: 'I like trying new social activities and experiences regularly',
        category: 'social_activity'
    },

    // SOCIAL PREFERENCES - Depth
    {
        id: 'SD1',
        text: 'I prefer deep, intimate conversations over small talk',
        category: 'social_depth'
    },
    {
        id: 'SD2',
        text: 'I would rather have a few very close friends than many acquaintances',
        category: 'social_depth'
    },
    {
        id: 'SD3',
        text: 'I enjoy meeting many different people casually',
        category: 'social_depth',
        reverse: true
    },
    {
        id: 'SD4',
        text: 'I invest significant time and energy in my closest relationships',
        category: 'social_depth'
    }
];

export function calculatePersonalityScore(responses: Record<string, number>): PersonalityScore {
    const dimensionScores: Record<PersonalityDimension, number[]> = {
        openness: [],
        conscientiousness: [],
        extraversion: [],
        agreeableness: [],
        neuroticism: [],
        thinking_feeling: [],
        judging_perceiving: [],
        attachment_secure: [],
        attachment_anxious: [],
        attachment_avoidant: [],
        social_activity: [],
        social_depth: []
    };

    // Group responses by dimension
    questions.forEach(q => {
        const response = responses[q.id];
        if (response !== undefined) {
            const score = q.reverse ? (5 - response) : response;
            dimensionScores[q.category].push(score);
        }
    });

    // Calculate average for each dimension (convert to 0-100 scale)
    const calculateAverage = (scores: number[]): number => {
        if (scores.length === 0) return 50;
        const sum = scores.reduce((a, b) => a + b, 0);
        return (sum / scores.length) * 20; // Convert 1-5 scale to 0-100
    };

    return {
        openness: calculateAverage(dimensionScores.openness),
        conscientiousness: calculateAverage(dimensionScores.conscientiousness),
        extraversion: calculateAverage(dimensionScores.extraversion),
        agreeableness: calculateAverage(dimensionScores.agreeableness),
        neuroticism: calculateAverage(dimensionScores.neuroticism),
        thinkingFeeling: calculateAverage(dimensionScores.thinking_feeling),
        judgingPerceiving: calculateAverage(dimensionScores.judging_perceiving),
        attachmentSecure: calculateAverage(dimensionScores.attachment_secure),
        attachmentAnxious: calculateAverage(dimensionScores.attachment_anxious),
        attachmentAvoidant: calculateAverage(dimensionScores.attachment_avoidant),
        socialActivity: calculateAverage(dimensionScores.social_activity),
        socialDepth: calculateAverage(dimensionScores.social_depth)
    };
}

export function generatePersonalityProfile(scores: PersonalityScore): PersonalityProfile {
    // Determine personality type based on dominant traits
    const traits: string[] = [];

    // Big Five dominants
    if (scores.openness > 60) traits.push('Creative');
    if (scores.conscientiousness > 60) traits.push('Organized');
    if (scores.extraversion > 60) traits.push('Social');
    if (scores.agreeableness > 60) traits.push('Harmonious');
    if (scores.neuroticism < 40) traits.push('Stable');

    // MBTI-like classification
    const e_i = scores.extraversion > 50 ? 'E' : 'I';
    const t_f = scores.thinkingFeeling > 50 ? 'F' : 'T';
    const j_p = scores.judgingPerceiving > 50 ? 'P' : 'J';
    const mbtiLike = `${e_i}${t_f}${j_p}`;

    // Attachment style
    let attachmentStyle = '';
    const maxAttachment = Math.max(
        scores.attachmentSecure,
        scores.attachmentAnxious,
        scores.attachmentAvoidant
    );
    if (maxAttachment === scores.attachmentSecure) attachmentStyle = 'Secure';
    else if (maxAttachment === scores.attachmentAnxious) attachmentStyle = 'Anxious';
    else attachmentStyle = 'Avoidant';

    // Generate type string
    const type = `${mbtiLike} - ${traits.slice(0, 3).join(', ')} (${attachmentStyle})`;

    // Generate description
    const description = generateDescription(scores, attachmentStyle);

    // Generate strengths
    const strengths = generateStrengths(scores);

    // Generate ideal social circle description
    const idealSocialCircle = generateIdealSocialCircle(scores);

    // Generate compatibility factors
    const compatibilityFactors = generateCompatibilityFactors(scores);

    return {
        scores,
        type,
        description,
        strengths,
        idealSocialCircle,
        compatibilityFactors
    };
}

function generateDescription(scores: PersonalityScore, attachmentStyle: string): string {
    let desc = '';

    // Extraversion
    if (scores.extraversion > 60) {
        desc += 'You are energized by social interactions and thrive in group settings. ';
    } else if (scores.extraversion < 40) {
        desc += 'You recharge through solitude and prefer intimate, meaningful connections. ';
    } else {
        desc += 'You balance social engagement with personal reflection. ';
    }

    // Openness
    if (scores.openness > 60) {
        desc += 'Your creative, curious mind constantly seeks new experiences and perspectives. ';
    } else if (scores.openness < 40) {
        desc += 'You value tradition, practicality, and proven approaches. ';
    }

    // Conscientiousness
    if (scores.conscientiousness > 60) {
        desc += 'Your organized, disciplined nature helps you achieve your goals consistently. ';
    } else if (scores.conscientiousness < 40) {
        desc += 'You embrace spontaneity and adapt fluidly to changing circumstances. ';
    }

    // Agreeableness
    if (scores.agreeableness > 60) {
        desc += 'You prioritize harmony and deeply care about others\' wellbeing. ';
    } else if (scores.agreeableness < 40) {
        desc += 'You value honesty and directness in your interactions. ';
    }

    // Attachment
    desc += `With a ${attachmentStyle.toLowerCase()} attachment style, `;
    if (attachmentStyle === 'Secure') {
        desc += 'you form stable, trusting relationships while maintaining healthy independence.';
    } else if (attachmentStyle === 'Anxious') {
        desc += 'you deeply value close connections and seek reassurance in relationships.';
    } else {
        desc += 'you highly value independence while navigating emotional intimacy.';
    }

    return desc;
}

function generateStrengths(scores: PersonalityScore): string[] {
    const strengths: string[] = [];

    if (scores.openness > 60) {
        strengths.push('Creative problem-solving and innovative thinking');
        strengths.push('Adaptability to new situations and ideas');
    }

    if (scores.conscientiousness > 60) {
        strengths.push('Strong organizational and planning skills');
        strengths.push('Reliability and commitment to goals');
    }

    if (scores.extraversion > 60) {
        strengths.push('Excellent networking and social skills');
        strengths.push('Natural leadership in group settings');
    }

    if (scores.agreeableness > 60) {
        strengths.push('Empathy and emotional intelligence');
        strengths.push('Conflict resolution and team harmony');
    }

    if (scores.neuroticism < 40) {
        strengths.push('Emotional stability under pressure');
        strengths.push('Resilience in facing challenges');
    }

    if (scores.attachmentSecure > 60) {
        strengths.push('Healthy relationship boundaries');
        strengths.push('Effective emotional communication');
    }

    return strengths.slice(0, 5);
}

function generateIdealSocialCircle(scores: PersonalityScore): string {
    let circle = '';

    // Size and activity level
    if (scores.extraversion > 60 && scores.socialActivity > 60) {
        circle += 'A large, dynamic social circle with regular group activities and events. ';
    } else if (scores.extraversion < 40 && scores.socialDepth > 60) {
        circle += 'A small, intimate circle of close friends with deep, meaningful connections. ';
    } else {
        circle += 'A balanced social circle with both group activities and one-on-one time. ';
    }

    // Depth
    if (scores.socialDepth > 60) {
        circle += 'You thrive with friends who engage in profound conversations and emotional intimacy. ';
    } else if (scores.socialDepth < 40) {
        circle += 'You enjoy diverse, casual friendships across different contexts. ';
    }

    // Values alignment
    if (scores.openness > 60) {
        circle += 'Seek intellectuals, creatives, and adventurous spirits who challenge your thinking.';
    } else if (scores.conscientiousness > 60) {
        circle += 'Connect with goal-oriented, reliable individuals who share your values.';
    } else {
        circle += 'Find people who appreciate both stability and spontaneity.';
    }

    return circle;
}

function generateCompatibilityFactors(scores: PersonalityScore): string[] {
    const factors: string[] = [];

    if (scores.extraversion > 60) {
        factors.push('High social energy - compatible with other extraverts or balanced introverts');
    } else if (scores.extraversion < 40) {
        factors.push('Low social energy - best with introverts or understanding extraverts');
    }

    if (scores.openness > 60) {
        factors.push('Openness to experience - seeks intellectually curious individuals');
    }

    if (scores.agreeableness > 60) {
        factors.push('High empathy - harmonious with agreeable and emotionally aware people');
    }

    if (scores.attachmentSecure > 60) {
        factors.push('Secure attachment - can build healthy relationships with all types');
    } else if (scores.attachmentAnxious > 60) {
        factors.push('Anxious attachment - needs reassuring, communicative partners');
    } else if (scores.attachmentAvoidant > 60) {
        factors.push('Avoidant attachment - requires patient partners who respect independence');
    }

    if (scores.conscientiousness > 60) {
        factors.push('High organization - pairs well with structured or complementary spontaneous types');
    }

    if (scores.socialDepth > 60) {
        factors.push('Depth-seeking - thrives with others who value meaningful conversations');
    }

    return factors;
}

export function calculateCompatibility(profile1: PersonalityScore, profile2: PersonalityScore): number {
    // Calculate compatibility score (0-100)
    let compatibility = 0;

    // Similar extraversion levels (or complementary)
    const extraversionDiff = Math.abs(profile1.extraversion - profile2.extraversion);
    compatibility += (100 - extraversionDiff) * 0.15;

    // Similar openness
    const opennessDiff = Math.abs(profile1.openness - profile2.openness);
    compatibility += (100 - opennessDiff) * 0.15;

    // Complementary or similar agreeableness (both high is good)
    const agreeablenessAvg = (profile1.agreeableness + profile2.agreeableness) / 2;
    compatibility += agreeablenessAvg * 0.2;

    // Similar neuroticism (both low is ideal)
    const neuroticismAvg = (profile1.neuroticism + profile2.neuroticism) / 2;
    compatibility += (100 - neuroticismAvg) * 0.1;

    // Attachment compatibility (secure is always compatible, anxious-avoidant is challenging)
    const p1Secure = profile1.attachmentSecure > Math.max(profile1.attachmentAnxious, profile1.attachmentAvoidant);
    const p2Secure = profile2.attachmentSecure > Math.max(profile2.attachmentAnxious, profile2.attachmentAvoidant);

    if (p1Secure || p2Secure) {
        compatibility += 15; // At least one secure attachment helps
    }

    const p1Anxious = profile1.attachmentAnxious > profile1.attachmentAvoidant;
    const p2Avoidant = profile2.attachmentAvoidant > profile2.attachmentAnxious;

    if ((p1Anxious && p2Avoidant) || (!p1Anxious && !p2Avoidant && !p1Secure && !p2Secure)) {
        compatibility -= 10; // Anxious-avoidant pairing is challenging
    }

    // Similar social depth preferences
    const depthDiff = Math.abs(profile1.socialDepth - profile2.socialDepth);
    compatibility += (100 - depthDiff) * 0.15;

    // Similar activity levels
    const activityDiff = Math.abs(profile1.socialActivity - profile2.socialActivity);
    compatibility += (100 - activityDiff) * 0.1;

    return Math.max(0, Math.min(100, compatibility));
}
