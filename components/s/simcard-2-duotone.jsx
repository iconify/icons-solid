import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/j-w8v-bfx.css';
import '../../css/s/s2fy49jgq.css';
import '../../css/a/azy4jv5dr.css';
import '../../css/b/bq1_vjbfd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="j-w8v-bfx"/><path class="s2fy49jgq"/></g><path class="azy4jv5dr"/><path class="bq1_vjbfd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-2-duotone"} {...others} />);
}

export default Component;
