import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q69yhcc_v.css';
import '../../css/j/j5iq41b-u.css';
import '../../css/w/wckm3a6qe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="q69yhcc_v wm-shadow"/><path class="j5iq41b-u wm-shadow"/><path class="wckm3a6qe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:scale"} {...others} />);
}

export default Component;
