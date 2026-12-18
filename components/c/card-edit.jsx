import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/g/gk2zlg32b.css';
import '../../css/i/i_qjplbfg.css';
import '../../css/n/ncxs2p8vd.css';
import '../../css/g/gg89jmtzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="gk2zlg32b"/><path class="i_qjplbfg"/><path class="ncxs2p8vd"/><path class="gg89jmtzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-edit"} {...others} />);
}

export default Component;
