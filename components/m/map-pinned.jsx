import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qcof79b9h.css';
import '../../css/w/wt2v25byr.css';
import '../../css/p/pp-chuf1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qcof79b9h"/><path class="wt2v25byr"/><path class="pp-chuf1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:map-pinned"} {...others} />);
}

export default Component;
