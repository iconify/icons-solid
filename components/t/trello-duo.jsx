import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ufeen8b9f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/llzuyv2uk.css';
import '../../css/d/dniq15w0e.css';
import '../../css/h/h54w2ubhw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary ufeen8b9f"/><g class="dt0cm9dhy primary"><path class="llzuyv2uk"/><path class="dniq15w0e"/><path class="h54w2ubhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:trello-duo"} {...others} />);
}

export default Component;
