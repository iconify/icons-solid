import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6r-h-bwy.css';
import '../../css/l/lcbe7mbwg.css';
import '../../css/x/x5yb74b6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="v6r-h-bwy"/><circle class="lcbe7mbwg"/><circle class="x5yb74b6j"/><line x1="3.5" x2="12.75" y1="6" y2="6"/><line x1="17.25" x2="20.5" y1="6" y2="6"/><line x1="3.5" x2="5.75" y1="12" y2="12"/><line x1="10.25" x2="20.5" y1="12" y2="12"/><line x1="3.5" x2="11.25" y1="18" y2="18"/><line x1="15.75" x2="20.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sliders-horizontal"} {...others} />);
}

export default Component;
