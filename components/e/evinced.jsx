import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cwv24fi1q.css';
import '../../css/l/l0mrt3yrv.css';
import '../../css/s/s8fcyqb0h.css';
import '../../css/m/mrubv_brb.css';
import '../../css/e/e2i964bse.css';
import '../../css/j/js_lahbmt.css';
import '../../css/q/qcrdmxb_j.css';
import '../../css/u/u8zzdjbnd.css';

const viewBox = {"width":224.06,"height":40.511};
const content = `<g class="cwv24fi1q"><path class="l0mrt3yrv"/><path class="s8fcyqb0h"/><path class="mrubv_brb"/><path class="e2i964bse"/><path class="js_lahbmt"/><path class="qcrdmxb_j"/></g><path class="u8zzdjbnd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:evinced"} {...others} />);
}

export default Component;
