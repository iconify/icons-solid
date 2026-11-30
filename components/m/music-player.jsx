import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w9jzcvbvd.css';
import '../../css/q/q_3vvubnh.css';
import '../../css/k/kuvk-j0en.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="w9jzcvbvd"/><path class="q_3vvubnh"/><path class="kuvk-j0en"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:music-player"} {...others} />);
}

export default Component;
