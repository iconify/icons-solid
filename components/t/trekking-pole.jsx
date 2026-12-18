import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ndjujrbmh.css';
import '../../css/z/zauubkbqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ndjujrbmh"/><path class="zauubkbqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trekking-pole"} {...others} />);
}

export default Component;
