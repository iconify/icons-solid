import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1g1kpbaz.css';
import '../../css/b/bczl-sbct.css';
import '../../css/o/okuoknbrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="b1g1kpbaz"/><path class="bczl-sbct"/><line x1="6.25" x2="17.75" y1="12.5" y2="12.5"/><path class="okuoknbrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:basketball-hoop"} {...others} />);
}

export default Component;
