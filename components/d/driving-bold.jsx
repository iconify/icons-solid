import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c5zvuxb3f.css';
import '../../css/z/zl70wyrxy.css';
import '../../css/m/mmxs79trd.css';
import '../../css/n/nkmnzi_an.css';
import '../../css/e/eks6lz91n.css';
import '../../css/h/hec-_kbfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c5zvuxb3f"/><path class="zl70wyrxy"/><path class="mmxs79trd"/><path class="nkmnzi_an"/><path class="eks6lz91n"/><path class="hec-_kbfx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driving-bold"} {...others} />);
}

export default Component;
