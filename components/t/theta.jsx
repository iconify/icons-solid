import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vu5_33b3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vu5_33b3x"/><line x1="6.75" x2="17.25" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:theta"} {...others} />);
}

export default Component;
