import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/os-nxu2lo.css';
import '../../css/n/njmoq_b4w.css';
import '../../css/n/nvcjllbuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="os-nxu2lo"/><line x1="8.77" x2="19.53" y1="8.15" y2="5.87"/><line x1="3" x2="3" y1="12.5" y2="20.5"/><path class="njmoq_b4w"/><path class="nvcjllbuw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-card"} {...others} />);
}

export default Component;
