import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ebodq_02d.css';
import '../../css/y/yg9dkcbod.css';
import '../../css/z/zboeiybol.css';
import '../../css/p/pc22opd4c.css';
import '../../css/i/ixdhhqg5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ebodq_02d"/><path class="yg9dkcbod"/><path class="zboeiybol"/><path class="pc22opd4c"/><path class="yg9dkcbod"/><path class="ixdhhqg5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:paint-bucket-duotone"} {...others} />);
}

export default Component;
