import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w20ilc_uh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w20ilc_uh"/><line x1="9.5" x2="6.5" y1="9.5" y2="6.5"/><line x1="14.5" x2="17.5" y1="9.5" y2="6.5"/><line x1="14.5" x2="17.5" y1="14.5" y2="17.5"/><line x1="9.5" x2="6.5" y1="14.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fullscreen"} {...others} />);
}

export default Component;
