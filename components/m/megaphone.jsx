import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl5k8u45k.css';
import '../../css/p/pr46ivekk.css';
import '../../css/r/ra8ho12vl.css';
import '../../css/u/uh2lowiiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kl5k8u45k"/><path class="pr46ivekk"/><path class="ra8ho12vl"/><path class="uh2lowiiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:megaphone"} {...others} />);
}

export default Component;
