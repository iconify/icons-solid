import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j6m1zeb8u.css';
import '../../css/x/xu8qj5_eo.css';
import '../../css/m/m--nk_bbm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j6m1zeb8u wm-k"/><path class="wm-k xu8qj5_eo"/><circle class="m--nk_bbm wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:worm-duo"} {...others} />);
}

export default Component;
