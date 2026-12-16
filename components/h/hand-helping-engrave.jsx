import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/di9nb-_8c.css';
import '../../css/t/toio1zudv.css';
import '../../css/h/h4882bkuh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="di9nb-_8c"/><path class="toio1zudv wm-shadow"/><path class="h4882bkuh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-helping-engrave"} {...others} />);
}

export default Component;
