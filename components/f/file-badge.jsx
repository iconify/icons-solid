import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/s8k3g9ifc.css';
import '../../css/c/cyuq641mx.css';
import '../../css/z/zmmknn5oz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="s8k3g9ifc"/><path class="cyuq641mx"/><path class="zmmknn5oz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:file-badge"} {...others} />);
}

export default Component;
