import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl4lbgjwr.css';
import '../../css/g/ggp0m5biq.css';
import '../../css/x/xb389lb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yl4lbgjwr"/><path class="ggp0m5biq"/><path class="xb389lb_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-broken"} {...others} />);
}

export default Component;
