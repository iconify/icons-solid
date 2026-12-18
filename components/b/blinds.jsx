import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="3" x2="21" y1="7.25" y2="7.25"/><line x1="3" x2="21" y1="10.75" y2="10.75"/><line x1="3" x2="21" y1="14.25" y2="14.25"/><line x1="16.5" x2="16.5" y1="14.25" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blinds"} {...others} />);
}

export default Component;
