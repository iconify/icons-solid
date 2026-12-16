import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rmxw6d81w.css';
import '../../css/h/h1uoy07gn.css';
import '../../css/t/t5l1wlbzm.css';
import '../../css/b/buk_scc2f.css';
import '../../css/n/njmmdi-ci.css';
import '../../css/z/z0z_ywiop.css';
import '../../css/z/z-2nsdbpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="rmxw6d81w wm-shadow"/><path class="h1uoy07gn"/><path class="t5l1wlbzm"/><path class="buk_scc2f"/><path class="njmmdi-ci"/><path class="z0z_ywiop"/><path class="z-2nsdbpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:cable-car"} {...others} />);
}

export default Component;
