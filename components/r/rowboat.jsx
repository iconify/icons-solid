import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cwo88pbdv.css';
import '../../css/o/o13au0_la.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cwo88pbdv"/><line x1="9.5" x2="5.64" y1="12" y2="6.22"/><line x1="14.5" x2="18.36" y1="12" y2="6.22"/><path class="o13au0_la"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rowboat"} {...others} />);
}

export default Component;
