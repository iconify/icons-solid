import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_eyj5c3w.css';
import '../../css/c/cu1zqobyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s_eyj5c3w"/><path class="cu1zqobyh"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rock"} {...others} />);
}

export default Component;
