import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x6coc1bfx.css';
import '../../css/h/hitou3hgu.css';
import '../../css/l/lvhtsfbco.css';
import '../../css/k/kspsqgbln.css';
import '../../css/f/fuz6c-7ie.css';
import '../../css/p/pl25dib4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow x6coc1bfx"/><path class="hitou3hgu"/><path class="lvhtsfbco"/><path class="kspsqgbln"/><path class="fuz6c-7ie"/><path class="pl25dib4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:rat"} {...others} />);
}

export default Component;
