import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/to0qb-6dr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="to0qb-6dr"/><line x1="12" x2="12" y1="8" y2="21"/><line x1="4.5" x2="19.5" y1="13" y2="13"/><line x1="4.5" x2="19.5" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:life-jacket"} {...others} />);
}

export default Component;
