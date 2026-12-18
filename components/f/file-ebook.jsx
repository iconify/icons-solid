import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/p/pllymsrry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r-rt0smax"/><path class="pllymsrry"/><line x1="12" x2="12" y1="12.25" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-ebook"} {...others} />);
}

export default Component;
