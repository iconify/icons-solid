import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dg8d4nb8b.css';
import '../../css/h/h7_vxwwsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dg8d4nb8b"/><line x1="8" x2="6.25" y1="15.25" y2="20.75"/><line x1="16" x2="17.75" y1="15.25" y2="20.75"/><path class="h7_vxwwsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:barbecue"} {...others} />);
}

export default Component;
