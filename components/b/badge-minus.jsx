import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d4gr4b-ew.css';
import '../../css/u/uqkiwjmzt.css';
import '../../css/y/yi2xqmb9b.css';
import '../../css/h/hooc3vbcx.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/a/aanj1ebpv.css';
import '../../css/z/zaf6n594y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d4gr4b-ew"/><path class="uqkiwjmzt"/><path class="wm-shine yi2xqmb9b"/><path class="hooc3vbcx wm-k"/><path class="l0v-b4kbr wm-a"/><path class="aanj1ebpv"/><path class="zaf6n594y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:badge-minus"} {...others} />);
}

export default Component;
