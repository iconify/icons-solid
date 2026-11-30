import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wkb-6sb5x.css';
import '../../css/o/obixscc1p.css';
import '../../css/s/s9nciw7qz.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/a/a6loj5ban.css';
import '../../css/p/p6_3ydb7p.css';
import '../../css/k/ky0_vub5i.css';
import '../../css/r/rv99wfobn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMvOxVDSB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wkb-6sb5x"/><path class="obixscc1p"/></mask><g mask="url(#SVGMvOxVDSB)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g><path class="x9ahn40kq"/><path class="a6loj5ban"/><path class="p6_3ydb7p"/><path class="ky0_vub5i"/><path class="rv99wfobn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:robot-vacuum-filled"} {...others} />);
}

export default Component;
