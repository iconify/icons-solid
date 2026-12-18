import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfie_2ocv.css';
import '../../css/s/sumc_lb5n.css';
import '../../css/a/a4kiavben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rfie_2ocv"/><path class="sumc_lb5n"/><line x1="6.5" x2="11" y1="11.5" y2="11.5"/><path class="a4kiavben"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flashcards-plus"} {...others} />);
}

export default Component;
