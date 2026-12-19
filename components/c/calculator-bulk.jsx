import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g8ezxubef.css';
import '../../css/d/dp031h7ww.css';
import '../../css/k/kdat5-s2e.css';
import '../../css/p/piaxwjbeo.css';
import '../../css/t/tngomhbec.css';
import '../../css/g/g8zl-hb2i.css';
import '../../css/v/vz46bnbmq.css';
import '../../css/c/c3evmccfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g8ezxubef"/><path class="dp031h7ww"/><path class="kdat5-s2e"/><path class="piaxwjbeo"/><path class="tngomhbec"/><path class="g8zl-hb2i"/><path class="vz46bnbmq"/><path class="c3evmccfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calculator-bulk"} {...others} />);
}

export default Component;
