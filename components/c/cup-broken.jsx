import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/e9-xtebki.css';
import '../../css/v/v1nq53b9i.css';
import '../../css/x/xy0qebcnc.css';
import '../../css/m/mvz2bh-zv.css';
import '../../css/r/ra19fibvn.css';
import '../../css/f/ftrp82bgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="e9-xtebki"/><path class="v1nq53b9i"/><path class="xy0qebcnc"/><path class="mvz2bh-zv"/><path class="ra19fibvn"/><path class="ftrp82bgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cup-broken"} {...others} />);
}

export default Component;
