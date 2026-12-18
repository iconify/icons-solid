import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy4eh5b3h.css';
import '../../css/b/bkvxchb8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gy4eh5b3h"/><line x1="10.5" x2="10.5" y1="3" y2="18"/><path class="bkvxchb8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:golf"} {...others} />);
}

export default Component;
