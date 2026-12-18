import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-l7nbcvx.css';
import '../../css/n/nxcjk5gco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h-l7nbcvx"/><circle class="nxcjk5gco"/><line x1="13.25" x2="16.5" y1="12.75" y2="9.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gauge"} {...others} />);
}

export default Component;
