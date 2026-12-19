import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/npqs27b5g.css';
import '../../css/i/irw5ehsqm.css';
import '../../css/g/g56bh1bhs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="npqs27b5g"/><path class="irw5ehsqm"/><path class="g56bh1bhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-notification-outline"} {...others} />);
}

export default Component;
