import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kllol_ygu.css';
import '../../css/j/j3g4ygbbs.css';
import '../../css/n/n0snz7kcw.css';
import '../../css/r/rqm4b6b-b.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kllol_ygu"/><path class="j3g4ygbbs wm-shine"/><path class="n0snz7kcw wm-k"/><path class="rqm4b6b-b wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:microphone"} {...others} />);
}

export default Component;
