import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v1gro2b3r.css';
import '../../css/j/j3cnd_jxa.css';
import '../../css/r/rc6ex6o5s.css';
import '../../css/b/bm_t49fgs.css';
import '../../css/d/demp2zbdc.css';
import '../../css/n/nxq6jsdgd.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="v1gro2b3r wm-shadow"/><path class="j3cnd_jxa"/><path class="rc6ex6o5s"/><path class="bm_t49fgs"/><path class="demp2zbdc"/><path class="nxq6jsdgd"/><path class="v0eyaibau wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:message-circle-off"} {...others} />);
}

export default Component;
