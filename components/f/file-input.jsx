import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/h-0_dch2t.css';
import '../../css/g/grbjywbyj.css';
import '../../css/l/lbe0hebgo.css';
import '../../css/v/v502m7qnb.css';
import '../../css/z/zzchek23v.css';
import '../../css/m/m2eawb6po.css';
import '../../css/u/uojrt_b8a.css';
import '../../css/i/i6vopo4kw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="h-0_dch2t"/><path class="grbjywbyj"/><path class="lbe0hebgo wm-shine"/><path class="v502m7qnb wm-k"/><path class="wm-a zzchek23v"/><path class="m2eawb6po"/><path class="uojrt_b8a"/><path class="i6vopo4kw wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-input"} {...others} />);
}

export default Component;
