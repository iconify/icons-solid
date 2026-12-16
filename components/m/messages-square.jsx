import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/umwxzj-lt.css';
import '../../css/r/r5zv38bsq.css';
import '../../css/w/w622frepn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="umwxzj-lt wm-k"/><path class="r5zv38bsq wm-a"/><path class="w622frepn wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:messages-square"} {...others} />);
}

export default Component;
