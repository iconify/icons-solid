import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/exfloshuv.css';
import '../../css/d/dus_6_b1z.css';
import '../../css/w/w6ob0gbti.css';
import '../../css/t/tyo1q-bgh.css';
import '../../css/v/vx36rhbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="exfloshuv"/><path class="dus_6_b1z"/><path class="w6ob0gbti"/><path class="tyo1q-bgh"/><path class="vx36rhbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-2-broken"} {...others} />);
}

export default Component;
