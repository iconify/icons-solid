import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l9dq7nbef.css';
import '../../css/j/jjppvfuey.css';
import '../../css/o/ovhnv2a6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="l9dq7nbef"/><path class="jjppvfuey"/><path class="ovhnv2a6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sander"} {...others} />);
}

export default Component;
