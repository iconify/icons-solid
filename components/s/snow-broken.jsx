import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqchvibay.css';
import '../../css/r/r8ram8ycf.css';
import '../../css/d/dl_opkbie.css';
import '../../css/f/fzdqeyfbv.css';
import '../../css/e/e22yozb5b.css';
import '../../css/s/sn9rrunvs.css';
import '../../css/e/essa_cajg.css';
import '../../css/g/g1ljf_bhl.css';
import '../../css/p/puaidubam.css';
import '../../css/v/v81s_db0b.css';
import '../../css/y/ydku6pbon.css';
import '../../css/y/yki190bcx.css';
import '../../css/r/rmmuxrlgz.css';
import '../../css/l/l9608ei9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lqchvibay"/><path class="r8ram8ycf"/><path class="dl_opkbie"/><path class="fzdqeyfbv"/><path class="e22yozb5b"/><path class="sn9rrunvs"/><path class="essa_cajg"/><path class="g1ljf_bhl"/><path class="puaidubam"/><path class="v81s_db0b"/><path class="ydku6pbon"/><path class="yki190bcx"/><path class="rmmuxrlgz"/><path class="l9608ei9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:snow-broken"} {...others} />);
}

export default Component;
