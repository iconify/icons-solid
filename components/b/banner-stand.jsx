import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4jhh8bha.css';
import '../../css/u/uxjw-nbma.css';
import '../../css/u/u782pnb2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u4jhh8bha"/><rect class="uxjw-nbma"/><circle class="u782pnb2p"/><line x1="9.5" x2="14.5" y1="11.5" y2="11.5"/><line x1="9.5" x2="13" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:banner-stand"} {...others} />);
}

export default Component;
