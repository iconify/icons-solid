import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qkww9eb_x.css';
import '../../css/e/em1ysfbvt.css';
import '../../css/q/qghk55nvb.css';
import '../../css/w/wp5c35bgf.css';
import '../../css/q/qyzi0_f-z.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/p/p7fz4lbuz.css';
import '../../css/u/u5-348box.css';
import '../../css/i/i28hx9fss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qkww9eb_x"/><path class="em1ysfbvt"/><path class="qghk55nvb"/><path class="wp5c35bgf"/><path class="qyzi0_f-z"/></g><path class="ityo8lbdk"/><path class="p7fz4lbuz"/><path class="u5-348box"/><path class="i28hx9fss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-duotone"} {...others} />);
}

export default Component;
