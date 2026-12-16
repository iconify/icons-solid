import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cq79q9b6z.css';
import '../../css/f/flda1zb7r.css';
import '../../css/g/guur3fb5n.css';
import '../../css/f/f9blitbww.css';
import '../../css/w/wpttu_u2a.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cq79q9b6z"/><path class="flda1zb7r"/><path class="guur3fb5n wm-shine"/><path class="f9blitbww wm-k"/><path class="wm-a wpttu_u2a"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pen-tool"} {...others} />);
}

export default Component;
