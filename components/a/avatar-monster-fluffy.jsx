import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x8d08ybqx.css';
import '../../css/o/oxpzlsbtg.css';
import '../../css/o/oo8dav_cm.css';
import '../../css/r/rst5hkbkw.css';
import '../../css/r/r1pnktakv.css';
import '../../css/c/cljasbc1d.css';
import '../../css/o/ol506-mtp.css';
import '../../css/r/r7nsofmsx.css';
import '../../css/i/i6508c7iw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow x8d08ybqx"/><path class="oxpzlsbtg"/><path class="oo8dav_cm"/><path class="rst5hkbkw"/><path class="r1pnktakv"/><path class="cljasbc1d wm-a"/><path class="ol506-mtp"/><path class="r7nsofmsx"/><path class="i6508c7iw wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:avatar-monster-fluffy"} {...others} />);
}

export default Component;
