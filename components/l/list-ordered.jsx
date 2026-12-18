import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn04i1bel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pn04i1bel"/><line x1="10.5" x2="20" y1="6" y2="6"/><line x1="10.5" x2="20" y1="12" y2="12"/><line x1="10.5" x2="20" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:list-ordered"} {...others} />);
}

export default Component;
