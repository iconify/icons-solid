import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/usnwx-b5u.css';
import '../../css/w/wv930tbgt.css';
import '../../css/s/s65v8paxh.css';
import '../../css/o/onzpvwosd.css';
import '../../css/h/hcbp8tb0t.css';
import '../../css/j/jk04aobki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="usnwx-b5u wm-shadow"/><path class="wm-a wv930tbgt"/><path class="s65v8paxh"/><path class="onzpvwosd"/><path class="hcbp8tb0t wm-a"/><path class="jk04aobki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:dragon-head"} {...others} />);
}

export default Component;
