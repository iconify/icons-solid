import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/criru6mbh.css';
import '../../css/k/k2m47zbvm.css';
import '../../css/e/e63hjvcul.css';
import '../../css/u/uswo3gbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="criru6mbh"/><path class="k2m47zbvm"/><path class="e63hjvcul"/><path class="uswo3gbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:playing-cards-fan-filled"} {...others} />);
}

export default Component;
