import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ca3hbb3bc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ca3hbb3bc"/><line x1="12" x2="12" y1="8" y2="14.5"/><line x1="8.75" x2="15.25" y1="11.25" y2="11.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:health-insurance"} {...others} />);
}

export default Component;
