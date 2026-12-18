import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj6jezbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="15.5" y1="4.5" y2="4.5"/><line x1="3.5" x2="15.5" y1="8.5" y2="8.5"/><line x1="3.5" x2="5.5" y1="12" y2="12"/><line x1="8.5" x2="10.5" y1="12" y2="12"/><line x1="13.5" x2="15.5" y1="12" y2="12"/><line x1="3.5" x2="15.5" y1="15.5" y2="15.5"/><line x1="3.5" x2="10" y1="19.5" y2="19.5"/><path class="lj6jezbzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:widow-control"} {...others} />);
}

export default Component;
