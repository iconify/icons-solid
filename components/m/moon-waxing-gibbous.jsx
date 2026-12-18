import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ys176wbet.css';
import '../../css/e/e5aoek5kp.css';
import '../../css/e/e6d2o3bsq.css';
import '../../css/n/nzo37dhab.css';
import '../../css/q/q9hy4jb4b.css';
import '../../css/w/wjrptu0pi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ys176wbet"/><circle class="e5aoek5kp"/><circle class="e6d2o3bsq"/><circle class="nzo37dhab"/><circle class="q9hy4jb4b"/><circle class="wjrptu0pi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moon-waxing-gibbous"} {...others} />);
}

export default Component;
