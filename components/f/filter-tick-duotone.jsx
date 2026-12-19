import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f2u3k47an.css';
import '../../css/i/ihusxxbip.css';
import '../../css/h/h0znj2bjl.css';
import '../../css/d/dzuz__boi.css';
import '../../css/r/rbbm7ubpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f2u3k47an"/><path class="ihusxxbip"/></g><path class="h0znj2bjl"/><path class="dzuz__boi"/><path class="rbbm7ubpw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-tick-duotone"} {...others} />);
}

export default Component;
