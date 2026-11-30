import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdre5g_ef.css';
import '../../css/w/wkmt2ih6e.css';
import '../../css/c/cu7219brq.css';
import '../../css/y/ypqyp4b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vdre5g_ef"/><path class="wkmt2ih6e"/><path class="vdre5g_ef"/><path class="cu7219brq"/><path class="ypqyp4b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-git-duotone"} {...others} />);
}

export default Component;
