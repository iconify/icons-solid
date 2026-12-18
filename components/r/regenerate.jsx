import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/keo5smpta.css';
import '../../css/c/cy-o_gb3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="keo5smpta"/><path class="cy-o_gb3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:regenerate"} {...others} />);
}

export default Component;
