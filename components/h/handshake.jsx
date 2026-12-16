import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aupdcdcem.css';
import '../../css/x/xmyxy4-sa.css';
import '../../css/n/n9gmfbpvp.css';
import '../../css/u/u-lz5ub3c.css';
import '../../css/a/aqc0hebfa.css';
import '../../css/u/um-9rmm7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="aupdcdcem wm-shadow"/><path class="wm-shadow xmyxy4-sa"/><path class="n9gmfbpvp"/><path class="u-lz5ub3c"/><path class="aqc0hebfa"/><path class="um-9rmm7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:handshake"} {...others} />);
}

export default Component;
