import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wb7nd8yez.css';
import '../../css/e/ez0p2gyzu.css';
import '../../css/t/t6ffbcc9y.css';
import '../../css/i/icr1lg3ao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wb7nd8yez"/><path class="ez0p2gyzu"/><path class="t6ffbcc9y"/><path class="icr1lg3ao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:megaphone-off"} {...others} />);
}

export default Component;
