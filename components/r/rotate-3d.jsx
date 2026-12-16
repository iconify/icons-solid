import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/p-6-sbbsb.css';
import '../../css/k/khvq1v9oz.css';
import '../../css/h/h6kjsljez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="p-6-sbbsb wm-k"/><path class="khvq1v9oz wm-a"/><path class="h6kjsljez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:rotate-3d"} {...others} />);
}

export default Component;
