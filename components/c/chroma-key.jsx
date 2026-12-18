import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/inxahnbet.css';
import '../../css/n/nupsc4bkw.css';
import '../../css/k/ke4ug0b-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="inxahnbet"/><line x1="3" x2="21" y1="4" y2="4"/><circle class="nupsc4bkw"/><path class="ke4ug0b-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chroma-key"} {...others} />);
}

export default Component;
