import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/ruyq27l1r.css';
import '../../css/h/h_6f3e75s.css';
import '../../css/p/prkhgnh_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ruyq27l1r"/><path class="h_6f3e75s"/><path class="prkhgnh_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:elephant"} {...others} />);
}

export default Component;
