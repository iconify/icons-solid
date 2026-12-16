import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r7o0iibvn.css';
import '../../css/x/xh2knkjiw.css';
import '../../css/x/xy2nh8bhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="r7o0iibvn wm-shadow"/><path class="wm-shadow xh2knkjiw"/><path class="xy2nh8bhq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bitcoin"} {...others} />);
}

export default Component;
