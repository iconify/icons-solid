import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t-zwjyblu.css';
import '../../css/g/g2yj4mb4s.css';
import '../../css/s/sb5zx2bbk.css';
import '../../css/x/x4n5cql9l.css';
import '../../css/o/of0ksw6ra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="t-zwjyblu"/><path class="g2yj4mb4s"/><path class="sb5zx2bbk"/><path class="x4n5cql9l"/><path class="of0ksw6ra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:timeline"} {...others} />);
}

export default Component;
