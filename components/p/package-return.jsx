import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pqbsb6bgb.css';
import '../../css/x/xnvl7567v.css';
import '../../css/o/ohwsefxhi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pqbsb6bgb"/><path class="xnvl7567v"/><path class="ohwsefxhi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:package-return"} {...others} />);
}

export default Component;
