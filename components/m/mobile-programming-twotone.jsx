import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtnvezvbm.css';
import '../../css/r/rg3hw0bbj.css';
import '../../css/t/tl-64qdfm.css';
import '../../css/u/ud44qwbud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vtnvezvbm"/><path class="rg3hw0bbj"/><path class="tl-64qdfm"/><path class="ud44qwbud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-programming-twotone"} {...others} />);
}

export default Component;
