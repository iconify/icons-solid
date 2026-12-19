import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ruhxnebwa.css';
import '../../css/b/b-o6p-byp.css';
import '../../css/h/hi5vngb_b.css';
import '../../css/q/qiksecb1p.css';
import '../../css/e/ep2xfrbrz.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ruhxnebwa"/><path class="b-o6p-byp"/><path class="hi5vngb_b"/><path class="qiksecb1p"/><path class="ep2xfrbrz"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:voice-cricle-twotone"} {...others} />);
}

export default Component;
