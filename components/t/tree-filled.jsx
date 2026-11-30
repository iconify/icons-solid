import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a58x_7bqt.css';
import '../../css/x/x3b1tsepz.css';
import '../../css/l/lr02_ebwb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a58x_7bqt"/><path class="x3b1tsepz"/><path class="lr02_ebwb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tree-filled"} {...others} />);
}

export default Component;
