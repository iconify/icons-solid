import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/buvvl5nxa.css';
import '../../css/u/u1q0qnbww.css';
import '../../css/h/h6e9mgb4l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="buvvl5nxa"/><path class="u1q0qnbww"/><path class="h6e9mgb4l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:folder-input"} {...others} />);
}

export default Component;
