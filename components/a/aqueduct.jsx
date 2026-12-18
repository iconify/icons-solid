import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pz4y2cccp.css';
import '../../css/q/q6me5faus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pz4y2cccp"/><path class="q6me5faus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:aqueduct"} {...others} />);
}

export default Component;
