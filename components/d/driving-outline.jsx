import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d8vricdhi.css';
import '../../css/k/kxpq0_b0t.css';
import '../../css/y/yplz-cc1m.css';
import '../../css/j/jn9rcr8jk.css';
import '../../css/g/gsegy7b6k.css';
import '../../css/x/x65fwbb3y.css';
import '../../css/c/c5zvuxb3f.css';
import '../../css/z/zl70wyrxy.css';
import '../../css/m/mmxs79trd.css';
import '../../css/d/d5s0r-skq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d8vricdhi"/><path class="kxpq0_b0t"/><path class="yplz-cc1m"/><path class="jn9rcr8jk"/><path class="gsegy7b6k"/><path class="x65fwbb3y"/><path class="c5zvuxb3f"/><path class="zl70wyrxy"/><path class="mmxs79trd"/><path class="d5s0r-skq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driving-outline"} {...others} />);
}

export default Component;
