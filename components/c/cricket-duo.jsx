import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zostl6b6t.css';
import '../../css/c/c-0ehfx3e.css';
import '../../css/k/kxxc-zbyw.css';
import '../../css/s/s4w3z5r6k.css';
import '../../css/e/eixjvcttl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zostl6b6t"/><path class="c-0ehfx3e"/><path class="kxxc-zbyw wm-a"/><path class="s4w3z5r6k wm-a"/><path class="eixjvcttl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cricket-duo"} {...others} />);
}

export default Component;
