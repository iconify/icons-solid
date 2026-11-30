import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ollyc3bho.css';
import '../../css/r/riira9pvx.css';
import '../../css/b/bbbkfsjcq.css';
import '../../css/l/le55sybqk.css';
import '../../css/f/fkx4-bbsg.css';
import '../../css/o/odu51tbkx.css';
import '../../css/n/nrw1tbcax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ollyc3bho"/><path class="riira9pvx"/><path class="bbbkfsjcq"/><path class="le55sybqk"/><path class="fkx4-bbsg"/><path class="odu51tbkx"/><path class="nrw1tbcax"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bezier-filled"} {...others} />);
}

export default Component;
