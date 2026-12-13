import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jdbd8nb6y.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eno1mhapt.css';
import '../../css/x/x6wdpdbhs.css';
import '../../css/v/v-vvtj5cj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jdbd8nb6y secondary"/><g class="dt0cm9dhy primary"><path class="eno1mhapt"/><path class="x6wdpdbhs"/><path class="v-vvtj5cj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:moonrise-duo"} {...others} />);
}

export default Component;
