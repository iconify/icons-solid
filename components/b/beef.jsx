import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/h/hzwm2ab3u.css';
import '../../css/t/th-hi3akx.css';
import '../../css/u/uss6_lbfq.css';
import '../../css/g/goatihbno.css';
import '../../css/k/kl52cmbgy.css';
import '../../css/p/pt6t_ebxl.css';
import '../../css/n/ngau6de3x.css';
import '../../css/u/u15_zob1w.css';
import '../../css/i/iul8ym9gj.css';
import '../../css/f/ff_-zdbte.css';
import '../../css/l/ljsa3cbgb.css';
import '../../css/q/qbqtmbb_z.css';
import '../../css/t/tveegdc0s.css';
import '../../css/a/aksmd0bmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="hzwm2ab3u wm-shadow"/><path class="th-hi3akx"/><path class="uss6_lbfq"/><path class="goatihbno"/><path class="kl52cmbgy"/><path class="pt6t_ebxl"/><path class="ngau6de3x"/><path class="u15_zob1w"/><path class="iul8ym9gj"/><path class="ff_-zdbte"/><path class="ljsa3cbgb"/><path class="qbqtmbb_z wm-shine"/><path class="tveegdc0s wm-deco"/><path class="aksmd0bmv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:beef"} {...others} />);
}

export default Component;
