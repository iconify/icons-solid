import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u5b-p-baj.css';
import '../../css/a/a6lg4ubyz.css';
import '../../css/y/yexu0pbhd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u5b-p-baj wm-k"/><path class="a6lg4ubyz"/><path class="wm-a yexu0pbhd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:thandai"} {...others} />);
}

export default Component;
