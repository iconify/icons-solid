import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kfn7-xbkg.css';
import '../../css/t/tum2p_lsl.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/h/hwlw0ibrq.css';
import '../../css/f/fbf05tb4d.css';
import '../../css/d/di2oxub2c.css';
import '../../css/w/wup8oy9nz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kfn7-xbkg"/><path class="tum2p_lsl"/><path class="saga-gbhu"/><path class="o0_jbabtw"/><path class="hwlw0ibrq"/><path class="fbf05tb4d"/><path class="di2oxub2c"/><path class="wup8oy9nz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-change-outline"} {...others} />);
}

export default Component;
