import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/a/at-p7w_ap.css';
import '../../css/x/xp8wk80tn.css';
import '../../css/s/smzegkb2a.css';
import '../../css/s/swvhiabwo.css';
import '../../css/z/zx07ki_5r.css';
import '../../css/p/p8w9_rbyv.css';
import '../../css/q/q6fmti2ak.css';
import '../../css/m/mdc7ambus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="at-p7w_ap wm-shadow"/><path class="xp8wk80tn"/><path class="smzegkb2a"/><path class="swvhiabwo"/><path class="zx07ki_5r"/><path class="p8w9_rbyv wm-shine"/><path class="q6fmti2ak wm-deco"/><path class="mdc7ambus wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:map-pinned"} {...others} />);
}

export default Component;
