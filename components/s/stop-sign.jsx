import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-uxb4baq.css';
import '../../css/j/jph3tp9_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-uxb4baq"/><path class="jph3tp9_l"/><line x1="12" x2="12" y1="16.75" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stop-sign"} {...others} />);
}

export default Component;
