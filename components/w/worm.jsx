import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/memiymb6f.css';
import '../../css/j/j9tvcybnv.css';
import '../../css/m/mxtqrs-tc.css';
import '../../css/i/itwivx9xi.css';
import '../../css/w/w7lp4t0to.css';
import '../../css/r/rmzwxk0am.css';
import '../../css/t/tpn5zhb2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="memiymb6f wm-shadow"/><path class="j9tvcybnv"/><path class="mxtqrs-tc"/><path class="itwivx9xi"/><path class="w7lp4t0to"/><path class="rmzwxk0am"/><path class="tpn5zhb2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:worm"} {...others} />);
}

export default Component;
