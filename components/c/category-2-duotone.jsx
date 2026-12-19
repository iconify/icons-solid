import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t1ecn768u.css';
import '../../css/m/m8uxe1-oq.css';
import '../../css/x/xh_lddbwa.css';
import '../../css/o/oz2obk8pz.css';
import '../../css/t/tzirc45fh.css';
import '../../css/g/gme61zspx.css';
import '../../css/o/onx1begwi.css';
import '../../css/b/b9_k3w6gy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t1ecn768u"/><path class="m8uxe1-oq"/><path class="xh_lddbwa"/><path class="oz2obk8pz"/></g><path class="tzirc45fh"/><path class="gme61zspx"/><path class="onx1begwi"/><path class="b9_k3w6gy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-2-duotone"} {...others} />);
}

export default Component;
