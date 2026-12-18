import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6yre_hdq.css';
import '../../css/o/o87n2gb4b.css';
import '../../css/j/jrqnk1b4c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="j6yre_hdq"/><circle class="o87n2gb4b"/><path class="jrqnk1b4c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:semicolon"} {...others} />);
}

export default Component;
