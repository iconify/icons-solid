import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h-tlk0bug.css';
import '../../css/m/m5ko7zubd.css';
import '../../css/a/a12rdgb0n.css';
import '../../css/p/p_1vqw1ep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h-tlk0bug"/><path class="m5ko7zubd"/><path class="a12rdgb0n"/><path class="p_1vqw1ep"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-gemini"} {...others} />);
}

export default Component;
