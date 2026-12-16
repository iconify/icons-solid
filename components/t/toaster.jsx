import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xcx847bha.css';
import '../../css/m/mc-q6s61s.css';
import '../../css/k/kbbhp2ibp.css';
import '../../css/t/tc6-58bvl.css';
import '../../css/b/berq50b4u.css';
import '../../css/r/r1ci51bse.css';
import '../../css/x/x-bf24bbb.css';
import '../../css/l/l2-11jf1v.css';
import '../../css/z/zt9xm9bvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xcx847bha"/><path class="mc-q6s61s"/><path class="kbbhp2ibp wm-shine"/><path class="tc6-58bvl wm-k"/><path class="berq50b4u wm-a"/><path class="r1ci51bse wm-s"/><path class="x-bf24bbb"/><path class="l2-11jf1v"/><path class="wm-shine zt9xm9bvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:toaster"} {...others} />);
}

export default Component;
