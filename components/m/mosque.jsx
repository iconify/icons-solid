import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pjkmfgbdp.css';
import '../../css/r/rdznt_i1u.css';
import '../../css/q/qlw25bb5b.css';
import '../../css/k/k7v1q4iml.css';
import '../../css/d/d_0v2s-gc.css';
import '../../css/p/pg-zembfx.css';
import '../../css/l/l1nc8fbiq.css';
import '../../css/m/m9nufjz-i.css';
import '../../css/g/gdfd6ebgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pjkmfgbdp"/><path class="rdznt_i1u"/><path class="qlw25bb5b wm-shine"/><path class="k7v1q4iml wm-k"/><path class="d_0v2s-gc wm-a"/><path class="pg-zembfx wm-s"/><path class="l1nc8fbiq"/><path class="m9nufjz-i"/><path class="gdfd6ebgb wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mosque"} {...others} />);
}

export default Component;
