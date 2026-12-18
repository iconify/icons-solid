import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bh1qu-w7q.css';
import '../../css/u/uklxhcc0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bh1qu-w7q"/><path class="uklxhcc0n"/><line x1="12" x2="12" y1="16" y2="20.75"/><line x1="8.5" x2="15.5" y1="20.75" y2="20.75"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fan-off"} {...others} />);
}

export default Component;
