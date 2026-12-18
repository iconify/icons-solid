import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p700smljx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5.5" x2="5.5" y1="4" y2="20"/><path class="p700smljx"/><line x1="10.5" x2="20.5" y1="6" y2="6"/><line x1="10.5" x2="20.5" y1="12" y2="12"/><line x1="10.5" x2="20.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:line-height"} {...others} />);
}

export default Component;
