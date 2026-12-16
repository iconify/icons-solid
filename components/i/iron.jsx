import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wiwk3k4yn.css';
import '../../css/q/q3r8ggm1r.css';
import '../../css/g/gbixy1cto.css';
import '../../css/v/v2r2r3b7g.css';
import '../../css/c/cru4gb_zj.css';
import '../../css/e/exssim77u.css';
import '../../css/d/dysjqbbiu.css';
import '../../css/x/xvqsi25qa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wiwk3k4yn"/><path class="q3r8ggm1r"/><path class="gbixy1cto wm-shine"/><path class="v2r2r3b7g wm-k"/><path class="cru4gb_zj wm-a"/><path class="exssim77u"/><path class="dysjqbbiu"/><path class="wm-shine xvqsi25qa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:iron"} {...others} />);
}

export default Component;
