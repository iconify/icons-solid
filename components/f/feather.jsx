import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wi0dt7bvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wi0dt7bvs"/><line x1="3.25" x2="14" y1="20.75" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:feather"} {...others} />);
}

export default Component;
