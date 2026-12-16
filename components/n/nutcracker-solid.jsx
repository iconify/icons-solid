import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aq9n6yt4u.css';
import '../../css/t/tj6200ble.css';
import '../../css/r/re3i6eb8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aq9n6yt4u wm-k"/><path class="tj6200ble wm-k"/><path class="re3i6eb8r wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:nutcracker-solid"} {...others} />);
}

export default Component;
