import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fffcpmbou.css';
import '../../css/o/ohhj8y2ui.css';
import '../../css/x/x7-0ig0sy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="fffcpmbou"/><path class="ohhj8y2ui"/><path class="x7-0ig0sy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:folder-output"} {...others} />);
}

export default Component;
