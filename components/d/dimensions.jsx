import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fi6kecb6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fi6kecb6y"/><line x1="8" x2="21" y1="4" y2="4"/><line x1="8" x2="8" y1="2.75" y2="5.25"/><line x1="21" x2="21" y1="2.75" y2="5.25"/><line x1="4" x2="4" y1="8" y2="21"/><line x1="2.75" x2="5.25" y1="8" y2="8"/><line x1="2.75" x2="5.25" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dimensions"} {...others} />);
}

export default Component;
