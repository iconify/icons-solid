import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/l/l1xqxh8-i.css';
import '../../css/u/uxgka5bdq.css';
import '../../css/d/dj6bpbc1r.css';
import '../../css/c/cghafvcms.css';
import '../../css/x/xh68vdnqz.css';
import '../../css/c/cw5ivibys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="l1xqxh8-i wm-shadow"/><path class="uxgka5bdq"/><path class="dj6bpbc1r"/><path class="cghafvcms"/><path class="wm-shine xh68vdnqz"/><path class="cw5ivibys wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:move-diagonal"} {...others} />);
}

export default Component;
