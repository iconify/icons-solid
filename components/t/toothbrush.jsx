import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gdjk1b6ev.css';
import '../../css/n/nzsljkb3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gdjk1b6ev"/><path class="nzsljkb3t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toothbrush"} {...others} />);
}

export default Component;
