import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fth5tobtc.css';
import '../../css/v/vj521dwse.css';
import '../../css/a/ajyxqfkvk.css';
import '../../css/r/r4i-3sbgd.css';
import '../../css/q/qof4yku4r.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fth5tobtc"/><path class="vj521dwse wm-shine"/><path class="ajyxqfkvk wm-k"/><path class="r4i-3sbgd wm-a"/><path class="qof4yku4r wm-s"/><path class="wm-deco wo89xnbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:remote-control"} {...others} />);
}

export default Component;
