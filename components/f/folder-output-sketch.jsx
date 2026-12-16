import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gkfw04xjv.css';
import '../../css/l/lx-i9rv8d.css';
import '../../css/q/q3pkzj0fo.css';
import '../../css/c/ce2bc5baw.css';
import '../../css/p/psvr0tvas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="gkfw04xjv"/><path class="lx-i9rv8d wm-k"/><path class="q3pkzj0fo wm-a"/><path class="ce2bc5baw wm-k"/><path class="psvr0tvas wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-output-sketch"} {...others} />);
}

export default Component;
