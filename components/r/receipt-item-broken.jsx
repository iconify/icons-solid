import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/l/l151tac3q.css';
import '../../css/m/mbctw_bbe.css';
import '../../css/q/qd_-lobrj.css';
import '../../css/g/g483o6p5g.css';
import '../../css/m/mujog_axm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="l151tac3q"/><path class="mbctw_bbe"/><path class="qd_-lobrj"/><path class="g483o6p5g"/><path class="mujog_axm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-item-broken"} {...others} />);
}

export default Component;
