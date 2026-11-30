import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u41cjrb_g.css';
import '../../css/q/q44bdobpm.css';
import '../../css/z/zyf91tbbk.css';
import '../../css/z/z5_hwhnru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u41cjrb_g"/><path class="q44bdobpm"/><path class="zyf91tbbk"/><path class="z5_hwhnru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevrons-right-left-duotone"} {...others} />);
}

export default Component;
