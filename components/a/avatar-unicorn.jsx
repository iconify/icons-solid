import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tow7mjrvd.css';
import '../../css/d/dd0wcpnei.css';
import '../../css/m/me8fe1l_g.css';
import '../../css/c/cr3u0eadn.css';
import '../../css/j/jdyghjbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tow7mjrvd"/><path class="dd0wcpnei wm-shine"/><path class="me8fe1l_g wm-k"/><path class="cr3u0eadn wm-a"/><path class="jdyghjbup wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-unicorn"} {...others} />);
}

export default Component;
