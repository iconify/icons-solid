import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_cj95bjo.css';
import '../../css/d/da4c01n0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="p_cj95bjo"/><path class="da4c01n0s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:girl"} {...others} />);
}

export default Component;
