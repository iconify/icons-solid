import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f47dg8bxz.css';
import '../../css/i/ivjprnb2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f47dg8bxz"/><line x1="4.6" x2="10.9" y1="14.5" y2="14.5"/><path class="ivjprnb2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pronunciation"} {...others} />);
}

export default Component;
