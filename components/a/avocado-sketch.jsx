import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fiiq68bxv.css';
import '../../css/g/g60gdp_6x.css';
import '../../css/r/rlys4bbiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fiiq68bxv"/><path class="g60gdp_6x wm-k"/><path class="rlys4bbiu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avocado-sketch"} {...others} />);
}

export default Component;
