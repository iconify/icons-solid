import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddd1lvb-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ddd1lvb-z"/><line x1="7" x2="5.5" y1="15.75" y2="21"/><line x1="10.5" x2="9" y1="15.75" y2="21"/><line x1="14" x2="12.5" y1="15.75" y2="21"/><line x1="17.5" x2="16" y1="15.75" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-downpour"} {...others} />);
}

export default Component;
