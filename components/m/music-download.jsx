import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgkoftbnf.css';
import '../../css/n/njjxklfjm.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hgkoftbnf"/><line x1="9" x2="20" y1="9.5" y2="7.5"/><circle class="njjxklfjm"/><path class="w169wwp-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:music-download"} {...others} />);
}

export default Component;
