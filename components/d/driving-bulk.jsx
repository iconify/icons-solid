import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c5zvuxb3f.css';
import '../../css/z/zl70wyrxy.css';
import '../../css/m/mmxs79trd.css';
import '../../css/p/psnzg2b2c.css';
import '../../css/l/lmr5ycb9f.css';
import '../../css/a/as67_lbtd.css';
import '../../css/c/cmfe6044w.css';
import '../../css/b/blkilxu7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c5zvuxb3f"/><path class="zl70wyrxy"/><path class="mmxs79trd"/><path class="psnzg2b2c"/><path class="lmr5ycb9f"/><path class="as67_lbtd"/><path class="cmfe6044w"/><path class="blkilxu7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driving-bulk"} {...others} />);
}

export default Component;
