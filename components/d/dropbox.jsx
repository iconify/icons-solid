import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qob0op2kq.css';
import '../../css/f/fu6xtx0_m.css';
import '../../css/e/ertgs-bhw.css';
import '../../css/f/ftzhd2bct.css';
import '../../css/s/sli4zgb5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qob0op2kq"/><path class="fu6xtx0_m"/><path class="ertgs-bhw"/><path class="ftzhd2bct"/><path class="sli4zgb5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dropbox"} {...others} />);
}

export default Component;
