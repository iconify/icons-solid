import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0pc7-euq.css';
import '../../css/x/xnn39zvld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u0pc7-euq"/><path class="xnn39zvld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:copy-plus"} {...others} />);
}

export default Component;
