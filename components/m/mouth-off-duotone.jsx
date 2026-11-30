import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sq7n59tsa.css';
import '../../css/s/sg2fo4aym.css';
import '../../css/f/fb1iv3-mz.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/d7myxcb0o.css';
import '../../css/g/gpvzg1blk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sq7n59tsa"/><path class="sg2fo4aym"/><path class="fb1iv3-mz"/><path class="sxs-rfblv"/><path class="d7myxcb0o"/><path class="gpvzg1blk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouth-off-duotone"} {...others} />);
}

export default Component;
