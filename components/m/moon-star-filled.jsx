import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ouf-x7mgk.css';
import '../../css/w/w_w-chmtz.css';
import '../../css/r/rf9p1tfnt.css';
import '../../css/x/x-d3d5b2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ouf-x7mgk"/><path class="w_w-chmtz"/><path class="rf9p1tfnt"/><path class="x-d3d5b2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:moon-star-filled"} {...others} />);
}

export default Component;
