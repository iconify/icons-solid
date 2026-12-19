import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oiw3trb_s.css';
import '../../css/v/vamzl7b2z.css';
import '../../css/x/x-hapkezi.css';
import '../../css/m/mglveghgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oiw3trb_s"/><path class="vamzl7b2z"/><path class="x-hapkezi"/><path class="mglveghgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-2-broken"} {...others} />);
}

export default Component;
