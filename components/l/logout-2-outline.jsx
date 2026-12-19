import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5abcibua.css';
import '../../css/f/fhrqm-lgj.css';
import '../../css/j/jo9m4bbax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x5abcibua"/><path class="fhrqm-lgj"/><path class="jo9m4bbax"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout-2-outline"} {...others} />);
}

export default Component;
