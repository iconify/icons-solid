import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l-ek-eb7w.css';
import '../../css/l/lh5bw4byl.css';
import '../../css/d/d0sxy65na.css';
import '../../css/s/s47oevbsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l-ek-eb7w wm-k"/><path class="lh5bw4byl wm-a"/><path class="d0sxy65na wm-k"/><path class="s47oevbsy wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snake-duo"} {...others} />);
}

export default Component;
