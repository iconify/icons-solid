import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/egsqa1boh.css';
import '../../css/e/eqn-k0jgh.css';
import '../../css/c/caezypbiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="egsqa1boh"/><path class="eqn-k0jgh"/><path class="caezypbiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:earplugs"} {...others} />);
}

export default Component;
