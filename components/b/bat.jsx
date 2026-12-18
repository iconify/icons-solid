import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9zn84b6h.css';
import '../../css/u/ucx9hobjr.css';
import '../../css/m/moljrvb-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9zn84b6h"/><circle class="ucx9hobjr"/><circle class="moljrvb-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bat"} {...others} />);
}

export default Component;
