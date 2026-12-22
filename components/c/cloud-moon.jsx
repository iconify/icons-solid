import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/r_kf1bb8z.css';
import '../../css/g/gr_k_hlyd.css';
import '../../css/a/a-myrxt_d.css';
import '../../css/v/vxx5h_5tt.css';
import '../../css/f/fgar6qb_l.css';
import '../../css/c/ce3gw_2iw.css';
import '../../css/a/aqbw--7hx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="r_kf1bb8z"/><path class="gr_k_hlyd"/><path class="a-myrxt_d"/><path class="vxx5h_5tt"/><path class="fgar6qb_l"/><path class="ce3gw_2iw"/><path class="aqbw--7hx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-moon"} {...others} />);
}

export default Component;
