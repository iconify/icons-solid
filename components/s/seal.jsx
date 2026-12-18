import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q257do58p.css';
import '../../css/h/h0r2b5r_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q257do58p"/><circle class="h0r2b5r_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seal"} {...others} />);
}

export default Component;
