import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q7pwbmegm.css';
import '../../css/w/wneoubc6n.css';
import '../../css/b/byjar2uyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q7pwbmegm"/><path class="wm-a wneoubc6n"/><path class="byjar2uyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tv-minimal-duo"} {...others} />);
}

export default Component;
