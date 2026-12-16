import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jjou0kbdr.css';
import '../../css/l/lzojyxb_q.css';
import '../../css/y/yu8gyub1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jjou0kbdr"/><path class="lzojyxb_q"/><path class="yu8gyub1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:ferris-wheel"} {...others} />);
}

export default Component;
