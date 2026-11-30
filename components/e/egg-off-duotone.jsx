import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h33w9el3i.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/x/x7s188mjf.css';
import '../../css/h/h5q3esjkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h33w9el3i"/><path class="sxs-rfblv"/><path class="x7s188mjf"/><path class="h5q3esjkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:egg-off-duotone"} {...others} />);
}

export default Component;
