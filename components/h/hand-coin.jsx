import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzclm4bwj.css';
import '../../css/n/njmoq_b4w.css';
import '../../css/n/nvcjllbuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="qzclm4bwj"/><line x1="3" x2="3" y1="12.5" y2="20.5"/><path class="njmoq_b4w"/><path class="nvcjllbuw"/><line x1="14.5" x2="14.5" y1="5" y2="8"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-coin"} {...others} />);
}

export default Component;
