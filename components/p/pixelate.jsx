import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpf6jeboa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hpf6jeboa"/><line x1="12" x2="12" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pixelate"} {...others} />);
}

export default Component;
