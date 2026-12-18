import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e09qgxb-c.css';
import '../../css/m/megnn-2md.css';
import '../../css/i/ik-_o0brg.css';
import '../../css/j/j1i1u7b2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e09qgxb-c"/><rect class="megnn-2md"/><rect class="ik-_o0brg"/><path class="j1i1u7b2s"/><line x1="12" x2="12" y1="12" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audiobook"} {...others} />);
}

export default Component;
