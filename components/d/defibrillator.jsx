import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ctmyt9trb.css';
import '../../css/j/jvh567bbb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ctmyt9trb"/><path class="jvh567bbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:defibrillator"} {...others} />);
}

export default Component;
