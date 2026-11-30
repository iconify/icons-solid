import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uxvin0b0t.css';
import '../../css/h/hh8d00bdi.css';
import '../../css/q/q7so-j7ya.css';
import '../../css/c/ccvjmnihu.css';
import '../../css/w/wx9zq9bwv.css';
import '../../css/j/jnaeixlwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="uxvin0b0t"/><path class="hh8d00bdi"/><path class="q7so-j7ya"/><path class="ccvjmnihu"/><path class="wx9zq9bwv"/><path class="jnaeixlwh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:graph-hub"} {...others} />);
}

export default Component;
