import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/av8jtybud.css';
import '../../css/t/tblqdxbdi.css';
import '../../css/t/tdr4iibgq.css';
import '../../css/m/m3e7ysbww.css';
import '../../css/o/o-831lb1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="av8jtybud wm-k"/><path class="tblqdxbdi wm-a"/><path class="tdr4iibgq wm-shadow"/><path class="m3e7ysbww wm-k"/><path class="o-831lb1q wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tornado-engrave"} {...others} />);
}

export default Component;
