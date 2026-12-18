import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s0g9asbjr.css';
import '../../css/w/wzr2z9arl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="8.5" x2="8.5" y1="20.5" y2="9.5"/><path class="s0g9asbjr"/><line x1="15.5" x2="15.5" y1="3.5" y2="14.5"/><path class="wzr2z9arl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mobile-data"} {...others} />);
}

export default Component;
