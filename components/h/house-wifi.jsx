import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dnujpcble.css';
import '../../css/j/jyvsddc9l.css';
import '../../css/b/bvr-5ih0t.css';
import '../../css/y/yvuoqfbwn.css';
import '../../css/b/bd59jw0pl.css';
import '../../css/k/kz1v2-_9v.css';
import '../../css/j/j4ep2tbmo.css';
import '../../css/o/odagkjb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dnujpcble"/><path class="jyvsddc9l"/><path class="bvr-5ih0t wm-shine"/><path class="wm-k yvuoqfbwn"/><path class="bd59jw0pl wm-a"/><path class="kz1v2-_9v"/><path class="j4ep2tbmo"/><path class="odagkjb1s wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:house-wifi"} {...others} />);
}

export default Component;
