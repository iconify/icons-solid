import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/f/fhbl5kbmk.css';
import '../../css/u/uw5kuce7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="si1p-b0_j"/><path class="fhbl5kbmk"/><path class="uw5kuce7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:margin-horizontal"} {...others} />);
}

export default Component;
