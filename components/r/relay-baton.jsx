import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlmc4mowi.css';
import '../../css/h/h1nghsb2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dlmc4mowi"/><path class="h1nghsb2o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:relay-baton"} {...others} />);
}

export default Component;
