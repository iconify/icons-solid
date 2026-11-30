import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wyt-sl71g.css';
import '../../css/r/r9h5ojbku.css';
import '../../css/e/e1tklbcky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wyt-sl71g"/><path class="r9h5ojbku"/><path class="e1tklbcky"/><path class="wyt-sl71g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:playing-cards-duotone"} {...others} />);
}

export default Component;
