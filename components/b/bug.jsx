import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u29_nccgw.css';
import '../../css/l/l4z4n0m_n.css';
import '../../css/u/uj4jz6l0u.css';
import '../../css/s/sox4c2b3m.css';
import '../../css/z/z-67l8eco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="u29_nccgw wm-shadow"/><path class="l4z4n0m_n wm-shadow"/><path class="uj4jz6l0u"/><path class="sox4c2b3m"/><path class="z-67l8eco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bug"} {...others} />);
}

export default Component;
