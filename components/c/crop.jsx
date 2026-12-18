import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cae1-6olr.css';
import '../../css/p/psve4ubpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cae1-6olr"/><path class="psve4ubpm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crop"} {...others} />);
}

export default Component;
