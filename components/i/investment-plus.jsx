import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a615a3bzn.css';
import '../../css/q/q4l26ubom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a615a3bzn"/><line x1="12" x2="12" y1="13" y2="9.5"/><path class="q4l26ubom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:investment-plus"} {...others} />);
}

export default Component;
