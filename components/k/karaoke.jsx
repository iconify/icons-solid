import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrg-mwbpo.css';
import '../../css/y/y_qyq928u.css';
import '../../css/j/jwuh3semc.css';
import '../../css/f/fm-6ueb9m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="lrg-mwbpo"/><path class="y_qyq928u"/><circle class="jwuh3semc"/><path class="fm-6ueb9m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:karaoke"} {...others} />);
}

export default Component;
