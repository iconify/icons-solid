import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/s/sneyzdbbg.css';
import '../../css/v/vgmj8abdb.css';
import '../../css/v/vu00xv2oo.css';
import '../../css/m/msdca_bbh.css';
import '../../css/j/jfhgldmgb.css';
import '../../css/e/eainu8bfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="sneyzdbbg"/><path class="vgmj8abdb"/><path class="vu00xv2oo"/><path class="msdca_bbh"/><path class="jfhgldmgb"/><path class="eainu8bfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-3-outline"} {...others} />);
}

export default Component;
