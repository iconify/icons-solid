import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mps8v10wo.css';
import '../../css/u/u72c4tbzk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mps8v10wo"/><path class="u72c4tbzk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:credits"} {...others} />);
}

export default Component;
