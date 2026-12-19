import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qkww9eb_x.css';
import '../../css/e/em1ysfbvt.css';
import '../../css/q/qghk55nvb.css';
import '../../css/p/pab79hbqi.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/p/p7fz4lbuz.css';
import '../../css/e/ej5rezbej.css';
import '../../css/u/u9numcimn.css';
import '../../css/h/hosbx1o_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qkww9eb_x"/><path class="em1ysfbvt"/><path class="qghk55nvb"/><path class="pab79hbqi"/></g><path class="ityo8lbdk"/><path class="p7fz4lbuz"/><path class="ej5rezbej"/><path class="u9numcimn"/><path class="hosbx1o_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-search-duotone"} {...others} />);
}

export default Component;
