import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7fi6eb_o.css';
import '../../css/t/t3iv4j_av.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q7fi6eb_o"/><line x1="6" x2="8" y1="12" y2="12"/><path class="t3iv4j_av"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:subtitles-edit"} {...others} />);
}

export default Component;
