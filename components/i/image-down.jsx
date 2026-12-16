import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/o/oaj5gwbrl.css';
import '../../css/t/tn8sf0bna.css';
import '../../css/x/xiyw1vyyg.css';
import '../../css/z/zryi-d5yo.css';
import '../../css/i/ixyg5cd4m.css';
import '../../css/x/xq5rl4bwa.css';
import '../../css/l/l02_sibqz.css';
import '../../css/w/wm16otbdr.css';
import '../../css/g/g2gb5rbgb.css';
import '../../css/u/uqvr5f-xl.css';
import '../../css/r/ru-pfjbib.css';
import '../../css/s/s4shepbrb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="oaj5gwbrl wm-shadow"/><path class="tn8sf0bna wm-shadow"/><path class="wm-shadow xiyw1vyyg"/><path class="wm-k zryi-d5yo"/><path class="ixyg5cd4m wm-k"/><path class="wm-k xq5rl4bwa"/><circle class="l02_sibqz wm-k"/><path class="wm-s wm16otbdr"/><path class="g2gb5rbgb wm-s"/><path class="uqvr5f-xl wm-s"/><path class="ru-pfjbib wm-s"/><path class="s4shepbrb wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:image-down"} {...others} />);
}

export default Component;
