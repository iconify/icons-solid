import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rk6e8ubqn.css';
import '../../css/u/utrhacbou.css';
import '../../css/m/mhqt-holx.css';
import '../../css/k/kjfjlfq0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rk6e8ubqn"/><path class="utrhacbou"/><path class="mhqt-holx"/><path class="kjfjlfq0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile-programming"} {...others} />);
}

export default Component;
