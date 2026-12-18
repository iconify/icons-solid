import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cga_cqbkp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cga_cqbkp"/><line x1="12.5" x2="17" y1="11.5" y2="7"/><line x1="12.5" x2="4" y1="11.5" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pitchfork"} {...others} />);
}

export default Component;
