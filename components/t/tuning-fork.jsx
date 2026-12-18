import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kes9n7mgr.css';
import '../../css/k/khv3j3boq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kes9n7mgr"/><line x1="12" x2="12" y1="13" y2="20.5"/><path class="khv3j3boq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tuning-fork"} {...others} />);
}

export default Component;
