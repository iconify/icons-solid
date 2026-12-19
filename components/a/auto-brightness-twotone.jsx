import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pecs7dj2a.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/n6ykrrhcj.css';
import '../../css/t/te2v2gbud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pecs7dj2a"/><g class="n52mgrb1s"><path class="n6ykrrhcj"/><path class="te2v2gbud"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:auto-brightness-twotone"} {...others} />);
}

export default Component;
