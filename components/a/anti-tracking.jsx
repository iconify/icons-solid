import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ioao71bvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ioao71bvb"/><line x1="12" x2="12" y1="2.75" y2="8"/><line x1="12" x2="12" y1="16" y2="21.25"/><line x1="2.75" x2="8" y1="12" y2="12"/><line x1="16" x2="21.25" y1="12" y2="12"/><line x1="4.5" x2="19.5" y1="4.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:anti-tracking"} {...others} />);
}

export default Component;
