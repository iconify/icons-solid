import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/c3237s2cq.css';
import '../../css/f/fi1kl6l9d.css';
import '../../css/b/b0dri8g5b.css';
import '../../css/g/g8kd5bbwc.css';
import '../../css/x/xu41_nbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="c3237s2cq"/><path class="fi1kl6l9d wm-shine"/><path class="b0dri8g5b wm-k"/><path class="g8kd5bbwc wm-a"/><path class="wm-deco xu41_nbfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cricket"} {...others} />);
}

export default Component;
