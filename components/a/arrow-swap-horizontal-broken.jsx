import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rec942bmv.css';
import '../../css/v/v_j1rabcj.css';
import '../../css/p/pzmxfw-cs.css';
import '../../css/v/v99dp3bqv.css';
import '../../css/y/ywferbe_w.css';
import '../../css/u/uodngyshq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="rec942bmv"/><path class="v_j1rabcj"/><path class="pzmxfw-cs"/><path class="v99dp3bqv"/><path class="ywferbe_w"/><path class="uodngyshq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-horizontal-broken"} {...others} />);
}

export default Component;
