import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wpkomzb1p.css';
import '../../css/y/yfdhdplxj.css';
import '../../css/p/pksyf1qzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wpkomzb1p"/><rect class="yfdhdplxj"/><path class="pksyf1qzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soccer-goal"} {...others} />);
}

export default Component;
