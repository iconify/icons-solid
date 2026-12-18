import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/apxmh8btx.css';
import '../../css/u/ucyryabub.css';
import '../../css/e/emb0okbzk.css';
import '../../css/l/lzj08ubnr.css';
import '../../css/n/njz2v0ble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="apxmh8btx"/><path class="ucyryabub"/><path class="emb0okbzk"/><path class="lzj08ubnr"/><path class="njz2v0ble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:password"} {...others} />);
}

export default Component;
