import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u0v0obbvx.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/k/koh70bc1k.css';
import '../../css/x/xwbgib9tn.css';
import '../../css/y/ydxa11bjo.css';
import '../../css/d/d88nyzisv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="u0v0obbvx"/><path class="kn21p-bsc"/><path class="koh70bc1k wm-shine"/><path class="wm-k xwbgib9tn"/><path class="wm-a ydxa11bjo"/><path class="d88nyzisv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-cat"} {...others} />);
}

export default Component;
