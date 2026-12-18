import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/utrhacbou.css';
import '../../css/m/mhqt-holx.css';
import '../../css/k/kjfjlfq0x.css';
import '../../css/f/fy7bu2ujq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="utrhacbou"/><path class="mhqt-holx"/><path class="kjfjlfq0x"/><path class="fy7bu2ujq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-code"} {...others} />);
}

export default Component;
