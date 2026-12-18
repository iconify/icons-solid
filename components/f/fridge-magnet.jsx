import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/r/r_xut_46i.css';
import '../../css/f/fjgl5vr4l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nh234736g"/><line x1="7.5" x2="7.5" y1="5.75" y2="9.75"/><path class="r_xut_46i"/><path class="fjgl5vr4l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fridge-magnet"} {...others} />);
}

export default Component;
