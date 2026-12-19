import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vdoyy0bcu.css';
import '../../css/s/szuce50jo.css';
import '../../css/g/ge1fs9h9f.css';
import '../../css/m/mu-q1fhmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vdoyy0bcu"/><path class="szuce50jo"/><path class="ge1fs9h9f"/><path class="mu-q1fhmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-star-outline"} {...others} />);
}

export default Component;
