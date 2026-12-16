import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/imtkzy0rk.css';
import '../../css/j/j_mnyufux.css';
import '../../css/a/aef6k-bbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="imtkzy0rk"/><path class="j_mnyufux"/><path class="aef6k-bbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:leafy-green"} {...others} />);
}

export default Component;
