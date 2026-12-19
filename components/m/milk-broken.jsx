import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hnxn-llyx.css';
import '../../css/k/kqd848bwy.css';
import '../../css/s/smcyxbd0b.css';
import '../../css/n/n8jtimoub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hnxn-llyx"/><path class="kqd848bwy"/><path class="smcyxbd0b"/><path class="n8jtimoub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:milk-broken"} {...others} />);
}

export default Component;
