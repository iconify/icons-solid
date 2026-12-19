import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fgygmreni.css';
import '../../css/w/wzo47nbfh.css';
import '../../css/x/xhys59bxu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fgygmreni"/><path class="wzo47nbfh"/><path class="xhys59bxu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-broken"} {...others} />);
}

export default Component;
