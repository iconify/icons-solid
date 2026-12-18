import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/porpps_7c.css';
import '../../css/q/qi-wfdbpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="porpps_7c"/><path class="qi-wfdbpm"/><line x1="12" x2="12" y1="16.75" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cotton"} {...others} />);
}

export default Component;
