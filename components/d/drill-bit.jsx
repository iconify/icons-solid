import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ttwrdmb3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ttwrdmb3k"/><line x1="9.5" x2="14.5" y1="8.5" y2="8.5"/><line x1="9.5" x2="14.5" y1="12.75" y2="10.75"/><line x1="9.5" x2="14.5" y1="16.75" y2="14.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drill-bit"} {...others} />);
}

export default Component;
