import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dk6s0gbmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="dk6s0gbmm"/><line x1="12" x2="12" y1="2.75" y2="4.25"/><line x1="11.26" x2="6.5" y1="7.59" y2="20.5"/><line x1="12.74" x2="17.5" y1="7.59" y2="20.5"/><line x1="8.9" x2="15.1" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drawing-compass"} {...others} />);
}

export default Component;
