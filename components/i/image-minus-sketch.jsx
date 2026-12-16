import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/esp2wx3jy.css';
import '../../css/z/zrdjh50vw.css';
import '../../css/t/t2s63sbxv.css';
import '../../css/k/k3sm9sbrh.css';
import '../../css/c/c65mswbpq.css';
import '../../css/r/rr2njva6j.css';
import '../../css/u/u27792bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="esp2wx3jy"/><path class="wm-k zrdjh50vw"/><path class="t2s63sbxv wm-a"/><path class="k3sm9sbrh wm-s"/><path class="c65mswbpq wm-k"/><path class="rr2njva6j wm-a"/><path class="u27792bbj wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-minus-sketch"} {...others} />);
}

export default Component;
