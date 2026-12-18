import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kf1fv0bzv.css';
import '../../css/q/qu_xg1bkk.css';
import '../../css/z/z4rpqorjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kf1fv0bzv"/><circle class="qu_xg1bkk"/><path class="z4rpqorjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:iot"} {...others} />);
}

export default Component;
