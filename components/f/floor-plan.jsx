import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/y/y7_lqimob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="12.5" x2="12.5" y1="3" y2="8.5"/><line x1="3" x2="8.5" y1="13" y2="13"/><path class="y7_lqimob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:floor-plan"} {...others} />);
}

export default Component;
