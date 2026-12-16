import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/odoanjnnv.css';
import '../../css/r/re0nqtmgs.css';
import '../../css/t/tgu6v5biq.css';
import '../../css/f/fmkirgbjd.css';
import '../../css/r/re7owikkk.css';
import '../../css/q/qk31hgi4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="odoanjnnv wm-k"/><path class="re0nqtmgs wm-a"/><path class="tgu6v5biq wm-shadow"/><path class="fmkirgbjd wm-k"/><path class="re7owikkk wm-k"/><path class="qk31hgi4u wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cow-engrave"} {...others} />);
}

export default Component;
