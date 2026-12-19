import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xv5d2kbdg.css';
import '../../css/m/m3fcph9mv.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/d/dl0bu9nib.css';
import '../../css/q/qgjpx4bic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="xv5d2kbdg"/><path class="m3fcph9mv"/><path class="ur4hvhm8g"/><path class="dl0bu9nib"/><path class="qgjpx4bic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code-2-broken"} {...others} />);
}

export default Component;
