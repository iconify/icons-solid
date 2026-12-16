import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/c/c88pi8beb.css';
import '../../css/y/ybd4d6f5l.css';
import '../../css/a/a6247n-gf.css';
import '../../css/d/dtw3c4bdl.css';
import '../../css/n/n5-tl2b1t.css';
import '../../css/v/vn9n4obyk.css';
import '../../css/m/mamj31z5h.css';
import '../../css/r/rl1rttwal.css';
import '../../css/w/wq5s54b3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="c88pi8beb wm-shadow"/><path class="ybd4d6f5l"/><path class="a6247n-gf"/><path class="dtw3c4bdl"/><path class="n5-tl2b1t wm-shine"/><path class="vn9n4obyk wm-s"/><path class="mamj31z5h wm-s"/><path class="rl1rttwal wm-s"/><path class="wm-deco wq5s54b3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:message-circle-off"} {...others} />);
}

export default Component;
