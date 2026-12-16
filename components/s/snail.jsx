import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r6dyf2btn.css';
import '../../css/h/huii42bll.css';
import '../../css/l/lbzn__p0b.css';
import '../../css/b/b4q3dib2k.css';
import '../../css/q/q5bm3s6gh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r6dyf2btn wm-k"/><path class="huii42bll wm-k"/><path class="lbzn__p0b wm-a"/><circle class="b4q3dib2k wm-a"/><circle class="q5bm3s6gh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snail"} {...others} />);
}

export default Component;
