import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wxaouubqc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wxaouubqc"/><line x1="8.85" x2="14.35" y1="13.5" y2="10.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tie"} {...others} />);
}

export default Component;
