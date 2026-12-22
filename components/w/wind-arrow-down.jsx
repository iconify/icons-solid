import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ocd8p2bvn.css';
import '../../css/q/q2jtl_b0v.css';
import '../../css/d/d5oh6mbye.css';
import '../../css/t/t1vrfacks.css';
import '../../css/o/o_gtsi6ww.css';
import '../../css/m/mt9ncy_0r.css';
import '../../css/d/d_lh_hbpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ocd8p2bvn"/><path class="q2jtl_b0v"/><path class="d5oh6mbye"/><path class="t1vrfacks"/><path class="o_gtsi6ww"/><path class="mt9ncy_0r"/><path class="d_lh_hbpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:wind-arrow-down"} {...others} />);
}

export default Component;
