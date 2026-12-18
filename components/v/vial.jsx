import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mla6qacwj.css';
import '../../css/z/zhh72mbla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mla6qacwj"/><path class="zhh72mbla"/><line x1="8" x2="16" y1="12.25" y2="12.25"/><line x1="8" x2="16" y1="17.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vial"} {...others} />);
}

export default Component;
