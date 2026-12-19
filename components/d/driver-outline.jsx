import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c-rnv6bgv.css';
import '../../css/c/cvz3behxe.css';
import '../../css/z/zte68e_2o.css';
import '../../css/r/r754tscvf.css';
import '../../css/f/fp9_2bblv.css';
import '../../css/s/shszkobrx.css';
import '../../css/i/ipw_txbdg.css';
import '../../css/t/tigl6cb8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c-rnv6bgv"/><path class="cvz3behxe"/><path class="zte68e_2o"/><path class="r754tscvf"/><path class="fp9_2bblv"/><path class="shszkobrx"/><path class="ipw_txbdg"/><path class="tigl6cb8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-outline"} {...others} />);
}

export default Component;
