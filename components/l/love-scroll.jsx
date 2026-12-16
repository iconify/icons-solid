import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/q/qja_f7bhx.css';
import '../../css/j/j7956eiaf.css';
import '../../css/x/xzzs1-jvu.css';
import '../../css/y/yl7wszxux.css';
import '../../css/x/x2ido8bgh.css';
import '../../css/m/m9aels33r.css';
import '../../css/b/bztdiacsv.css';
import '../../css/a/aemcon-rh.css';
import '../../css/t/t06-2ac6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="qja_f7bhx wm-shadow"/><path class="j7956eiaf wm-shadow"/><path class="wm-k xzzs1-jvu"/><path class="wm-k yl7wszxux"/><path class="wm-k x2ido8bgh"/><path class="m9aels33r wm-a"/><path class="bztdiacsv wm-s"/><path class="aemcon-rh wm-s"/><path class="t06-2ac6h wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:love-scroll"} {...others} />);
}

export default Component;
