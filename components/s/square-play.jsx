import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jh-d33clr.css';
import '../../css/j/juyez0bdt.css';
import '../../css/y/ye71r-20b.css';
import '../../css/t/t8p20zboe.css';
import '../../css/u/usaqtc2si.css';
import '../../css/s/s2cc0bbqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jh-d33clr wm-shadow"/><path class="juyez0bdt"/><path class="ye71r-20b"/><path class="t8p20zboe"/><path class="usaqtc2si"/><path class="s2cc0bbqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:square-play"} {...others} />);
}

export default Component;
