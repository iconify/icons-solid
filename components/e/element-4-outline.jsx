import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pxtnn88jn.css';
import '../../css/l/lef0z6b4f.css';
import '../../css/h/h-qlj_ppi.css';
import '../../css/m/mzymbbb8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pxtnn88jn"/><path class="lef0z6b4f"/><path class="h-qlj_ppi"/><path class="mzymbbb8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-4-outline"} {...others} />);
}

export default Component;
