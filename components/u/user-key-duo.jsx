import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a_0c-vozs.css';
import '../../css/c/cvf6ajqsc.css';
import '../../css/l/lh2tmfb_f.css';
import '../../css/l/ljeitrr-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a_0c-vozs"/><path class="cvf6ajqsc wm-s"/><path class="lh2tmfb_f wm-s"/><path class="ljeitrr-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:user-key-duo"} {...others} />);
}

export default Component;
