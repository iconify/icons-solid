import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x0y2p3inr.css';
import '../../css/w/wnydgbbwm.css';
import '../../css/h/h6qxazzms.css';
import '../../css/l/ljxxoabqg.css';
import '../../css/w/wt-h-0l6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow x0y2p3inr"/><path class="wm-shadow wnydgbbwm"/><path class="h6qxazzms"/><path class="ljxxoabqg"/><path class="wt-h-0l6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bluetooth"} {...others} />);
}

export default Component;
