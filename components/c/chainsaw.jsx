import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yjs8f5b1j.css';
import '../../css/u/usgruy7bj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yjs8f5b1j"/><path class="usgruy7bj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chainsaw"} {...others} />);
}

export default Component;
