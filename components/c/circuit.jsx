import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jzudmm2wh.css';
import '../../css/n/nfh7_qb-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jzudmm2wh"/><circle class="nfh7_qb-x"/><line x1="10.25" x2="10.25" y1="3.75" y2="8.25"/><line x1="13.75" x2="13.75" y1="4.5" y2="7.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:circuit"} {...others} />);
}

export default Component;
