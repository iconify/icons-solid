import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fi1hrabbr.css';
import '../../css/z/z2ua2beqo.css';
import '../../css/r/rkfot5b-b.css';
import '../../css/l/lmjphvbmw.css';
import '../../css/p/prqc9frko.css';
import '../../css/g/grhpc_gce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fi1hrabbr"/><path class="z2ua2beqo"/><path class="rkfot5b-b"/><path class="lmjphvbmw"/><path class="prqc9frko"/><path class="grhpc_gce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpods-outline"} {...others} />);
}

export default Component;
