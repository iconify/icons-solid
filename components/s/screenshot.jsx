import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh2bmolcp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lh2bmolcp"/><line x1="9.5" x2="12" y1="3" y2="3"/><line x1="18.5" x2="18.5" y1="9.5" y2="12"/><line x1="3" x2="3" y1="9.5" y2="12"/><line x1="9.5" x2="12" y1="18.5" y2="18.5"/><line x1="15.5" x2="21" y1="18.5" y2="18.5"/><line x1="18.5" x2="18.5" y1="15.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:screenshot"} {...others} />);
}

export default Component;
