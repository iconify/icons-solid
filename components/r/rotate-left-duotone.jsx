import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/h/hj2voykla.css';
import '../../css/x/xcuafi3hq.css';
import '../../css/j/juukneite.css';
import '../../css/a/af1o7lbdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="hj2voykla"/></g><path class="xcuafi3hq"/><path class="juukneite"/><path class="af1o7lbdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-left-duotone"} {...others} />);
}

export default Component;
