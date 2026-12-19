import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/i/i599prtsa.css';
import '../../css/j/jzu1kwihd.css';
import '../../css/c/cbs53mk_c.css';
import '../../css/q/qqcmteb0r.css';
import '../../css/w/w3q07jjax.css';
import '../../css/p/p2nwrrdsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="i599prtsa"/><path class="jzu1kwihd"/><path class="cbs53mk_c"/><path class="qqcmteb0r"/><path class="w3q07jjax"/><path class="p2nwrrdsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cake-outline"} {...others} />);
}

export default Component;
