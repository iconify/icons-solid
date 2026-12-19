import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/w/wi5fx_brh.css';
import '../../css/c/cd1z8-b3i.css';
import '../../css/t/tocm8-b6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="wi5fx_brh"/><path class="cd1z8-b3i"/><path class="tocm8-b6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-normal"} {...others} />);
}

export default Component;
