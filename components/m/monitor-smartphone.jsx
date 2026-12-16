import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pf12oeo3x.css';
import '../../css/g/gz99lcc6k.css';
import '../../css/r/rra-3pbqn.css';
import '../../css/m/msg-lzl0e.css';
import '../../css/g/g85hpr30a.css';
import '../../css/r/rxvhxfboe.css';
import '../../css/v/vz_hf1b0f.css';
import '../../css/e/ei1sdpb2t.css';
import '../../css/e/exokqgbyl.css';
import '../../css/h/hgwkt6ble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pf12oeo3x"/><path class="gz99lcc6k"/><path class="rra-3pbqn wm-s"/><path class="msg-lzl0e"/><path class="g85hpr30a wm-shine"/><path class="rxvhxfboe wm-k"/><path class="vz_hf1b0f wm-a"/><path class="ei1sdpb2t wm-s"/><path class="exokqgbyl"/><path class="hgwkt6ble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:monitor-smartphone"} {...others} />);
}

export default Component;
