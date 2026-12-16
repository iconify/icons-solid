import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qcidbg_mr.css';
import '../../css/b/b-iznyc8l.css';
import '../../css/b/blj0_1nia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qcidbg_mr"/><path class="b-iznyc8l"/><path class="blj0_1nia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:postcard"} {...others} />);
}

export default Component;
