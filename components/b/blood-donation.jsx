import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m6z9rbq8m.css';
import '../../css/t/t34m-2b_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m6z9rbq8m"/><path class="t34m-2b_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blood-donation"} {...others} />);
}

export default Component;
