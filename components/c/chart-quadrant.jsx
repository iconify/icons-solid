import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ckdzp1_gd.css';
import '../../css/w/wly25g53u.css';
import '../../css/v/v_lc1z1dr.css';
import '../../css/j/jafxhybim.css';
import '../../css/k/k54ygqevq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ckdzp1_gd"/><path class="wly25g53u"/><path class="v_lc1z1dr"/><path class="jafxhybim"/><path class="k54ygqevq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-quadrant"} {...others} />);
}

export default Component;
