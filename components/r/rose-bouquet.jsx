import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z8jzrfblx.css';
import '../../css/b/buepte0yw.css';
import '../../css/k/kan8ebajo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z8jzrfblx"/><path class="buepte0yw wm-a"/><path class="kan8ebajo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rose-bouquet"} {...others} />);
}

export default Component;
