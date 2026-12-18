import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbbjgw_it.css';
import '../../css/h/hx-rxnbzw.css';
import '../../css/m/m7thmobns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bbbjgw_it"/><line x1="9.5" x2="9.5" y1="3.5" y2="15"/><line x1="14.5" x2="14.5" y1="3.5" y2="15"/><line x1="9.5" x2="14.5" y1="9.25" y2="9.25"/><circle class="hx-rxnbzw"/><circle class="m7thmobns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:freight-wagon"} {...others} />);
}

export default Component;
