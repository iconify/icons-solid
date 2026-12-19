import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zn8_oj19i.css';
import '../../css/t/tum2p_lsl.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/r/rbc8ghblj.css';
import '../../css/l/lbugvmbja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zn8_oj19i"/><path class="tum2p_lsl"/><path class="saga-gbhu"/><path class="o0_jbabtw"/><path class="rbc8ghblj"/><path class="lbugvmbja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-tick-outline"} {...others} />);
}

export default Component;
