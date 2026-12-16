import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kawjkspap.css';
import '../../css/q/qwha9c6cw.css';
import '../../css/t/ta-i0abqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="kawjkspap"/><path class="qwha9c6cw"/><path class="ta-i0abqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:grid-3x3"} {...others} />);
}

export default Component;
