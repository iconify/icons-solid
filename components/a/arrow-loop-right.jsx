import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k812nnbpb.css';
import '../../css/v/v8l13mfju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k812nnbpb"/><path class="v8l13mfju"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-loop-right"} {...others} />);
}

export default Component;
