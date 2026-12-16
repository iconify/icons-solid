import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uvsc6-g8s.css';
import '../../css/y/yff3iub_j.css';
import '../../css/g/gzux1f8_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="uvsc6-g8s"/><path class="yff3iub_j"/><path class="gzux1f8_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:folder-key"} {...others} />);
}

export default Component;
