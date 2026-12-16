import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k_5n-rbzu.css';
import '../../css/u/uctsv_j5m.css';
import '../../css/e/eu2toi5nz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="k_5n-rbzu"/><path class="uctsv_j5m"/><path class="eu2toi5nz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:chart-bubble"} {...others} />);
}

export default Component;
