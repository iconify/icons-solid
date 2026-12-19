import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/w/w-8ev8b8g.css';
import '../../css/v/vy4a331uk.css';
import '../../css/q/qd_-lobrj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="w-8ev8b8g"/><path class="vy4a331uk"/><path class="qd_-lobrj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-minus-broken"} {...others} />);
}

export default Component;
