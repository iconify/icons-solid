import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/glnbd0zwl.css';
import '../../css/j/jl7j__q1e.css';
import '../../css/w/wlo5mpb6m.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="glnbd0zwl"/><path class="jl7j__q1e"/><path class="wlo5mpb6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:binoculars"} {...others} />);
}

export default Component;
