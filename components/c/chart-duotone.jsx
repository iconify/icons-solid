import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/i/iw28ve5ty.css';
import '../../css/c/cti53mcuw.css';
import '../../css/g/gi6rl4ior.css';
import '../../css/v/vw-rztkgf.css';
import '../../css/a/athmx-9ry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="iw28ve5ty"/><path class="cti53mcuw"/></g><path class="gi6rl4ior"/><path class="vw-rztkgf"/><path class="athmx-9ry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-duotone"} {...others} />);
}

export default Component;
