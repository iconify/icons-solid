import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ovx448bsi.css';
import '../../css/i/iv783-tye.css';
import '../../css/e/ege23sb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ovx448bsi wm-k"/><path class="iv783-tye wm-a"/><path class="ege23sb7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:file-scan"} {...others} />);
}

export default Component;
