import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i2f-kfcsg.css';
import '../../css/q/qrtpvubvb.css';
import '../../css/f/fccvhqb4p.css';
import '../../css/b/b-vot4b7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="i2f-kfcsg wm-shadow"/><path class="qrtpvubvb wm-k"/><path class="fccvhqb4p wm-k"/><path class="b-vot4b7d wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:broom"} {...others} />);
}

export default Component;
