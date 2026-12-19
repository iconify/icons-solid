import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1acnobav.css';
import '../../css/g/g546ch_1n.css';
import '../../css/o/ov3qpeb1f.css';
import '../../css/x/xn4zvpbmt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k1acnobav"/><path class="g546ch_1n"/><path class="ov3qpeb1f"/><path class="xn4zvpbmt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-broken"} {...others} />);
}

export default Component;
