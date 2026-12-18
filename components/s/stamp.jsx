import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2dceybsa.css';
import '../../css/u/uzjyku5co.css';
import '../../css/r/rs1l_uqmf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="o2dceybsa"/><path class="uzjyku5co"/><rect class="rs1l_uqmf"/><line x1="5.5" x2="18.5" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stamp"} {...others} />);
}

export default Component;
