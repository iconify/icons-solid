import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wiupxcctn.css';
import '../../css/b/bfwgu9bjm.css';
import '../../css/c/c-pyrgbvn.css';
import '../../css/w/wz2_wbbgo.css';
import '../../css/d/d-r5mdgot.css';
import '../../css/y/yum4eqb1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wiupxcctn"/><path class="bfwgu9bjm"/><path class="c-pyrgbvn"/><path class="wz2_wbbgo"/><path class="d-r5mdgot"/><path class="yum4eqb1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bluetooth-connected-duotone"} {...others} />);
}

export default Component;
