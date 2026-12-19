import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/apr2vttbn.css';
import '../../css/r/r9xxksbqw.css';
import '../../css/s/szwqjkomo.css';
import '../../css/r/rt6ft4jjy.css';
import '../../css/l/lql8cd1wa.css';
import '../../css/v/v7gudjcgp.css';
import '../../css/u/u20zg_bkl.css';
import '../../css/t/tq6inubll.css';
import '../../css/i/i7_rk8aub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v2cmpqgbf"/><g class="n52mgrb1s"><path class="apr2vttbn"/><path class="r9xxksbqw"/><path class="szwqjkomo"/><path class="rt6ft4jjy"/><path class="lql8cd1wa"/><path class="v7gudjcgp"/><path class="u20zg_bkl"/><path class="tq6inubll"/><path class="i7_rk8aub"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-horizontal-twotone"} {...others} />);
}

export default Component;
