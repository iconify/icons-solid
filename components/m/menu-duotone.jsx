import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/s/sygcq2bsk.css';
import '../../css/i/inohkecgz.css';
import '../../css/d/d3u1xu73l.css';
import '../../css/p/pj0jxetpl.css';
import '../../css/t/tpzmhrxvg.css';
import '../../css/c/c14rkccuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="sygcq2bsk"/><path class="inohkecgz"/><path class="d3u1xu73l"/></g><path class="pj0jxetpl"/><path class="tpzmhrxvg"/><path class="c14rkccuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-duotone"} {...others} />);
}

export default Component;
