import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/q/q6bm7pbvd.css';
import '../../css/o/ovvsf4byd.css';
import '../../css/u/um0giobdc.css';
import '../../css/b/bnc-8d3ms.css';
import '../../css/y/yr1350itd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="q6bm7pbvd"/><path class="ovvsf4byd"/><path class="um0giobdc"/><path class="bnc-8d3ms"/><path class="yr1350itd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-charging-broken"} {...others} />);
}

export default Component;
