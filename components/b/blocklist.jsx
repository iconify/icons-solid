import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r9bmh2vco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5" y2="5"/><line x1="3.5" x2="11.5" y1="10.5" y2="10.5"/><line x1="3.5" x2="8.5" y1="16" y2="16"/><circle class="r9bmh2vco"/><line x1="13.32" x2="19.68" y1="12.82" y2="19.18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blocklist"} {...others} />);
}

export default Component;
