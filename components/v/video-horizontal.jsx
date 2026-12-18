import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p2c3kwbjj.css';
import '../../css/j/jncajpesr.css';
import '../../css/t/tg69__pke.css';
import '../../css/r/rt6ft4jjy.css';
import '../../css/u/uldgmqbgi.css';
import '../../css/t/t7vjr9bth.css';
import '../../css/u/u20zg_bkl.css';
import '../../css/t/t-icvobrx.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p2c3kwbjj"/><path class="jncajpesr"/><path class="tg69__pke"/><path class="rt6ft4jjy"/><path class="uldgmqbgi"/><path class="t7vjr9bth"/><path class="u20zg_bkl"/><path class="t-icvobrx"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:video-horizontal"} {...others} />);
}

export default Component;
