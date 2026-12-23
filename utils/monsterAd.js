const BRAND = 'Monster Energy';
const HEADLINE = 'Unleash The Beast';
const BODY = 'Monster Energy packs taurine, ginseng and B vitamins into a bold energy blend built to keep you going all day.';
const CALL_TO_ACTION = 'Grab a can and Unleash The Beast today.';

function createMonsterAd() {
    return Object.freeze({
        brand: BRAND,
        headline: HEADLINE,
        body: BODY,
        callToAction: CALL_TO_ACTION
    });
}

module.exports = { createMonsterAd };
