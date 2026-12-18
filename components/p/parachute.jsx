import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zuk1_bblc.css';
import '../../css/z/zbfmsfbra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zuk1_bblc"/><rect class="zbfmsfbra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parachute"} {...others} />);
}

export default Component;
