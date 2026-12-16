import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tlogsu61g.css';
import '../../css/d/dh32hrbil.css';
import '../../css/f/f9jwz5bbs.css';
import '../../css/n/ni3v9_ojz.css';
import '../../css/h/hibw0rbfj.css';
import '../../css/d/d6vgadcpc.css';
import '../../css/v/vg17h0b4x.css';
import '../../css/o/o-ugkf8fy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tlogsu61g"/><path class="dh32hrbil"/><path class="f9jwz5bbs wm-shine"/><path class="ni3v9_ojz wm-k"/><path class="hibw0rbfj wm-a"/><path class="d6vgadcpc"/><path class="vg17h0b4x"/><path class="o-ugkf8fy wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cloud-hail"} {...others} />);
}

export default Component;
