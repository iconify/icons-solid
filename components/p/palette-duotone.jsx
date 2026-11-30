import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bjlh-gb_p.css';
import '../../css/i/icl2o0w1t.css';
import '../../css/f/foplypbjk.css';
import '../../css/x/xbh9r1b7z.css';
import '../../css/d/dtyxk1brk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bjlh-gb_p"/><path class="bjlh-gb_p"/><path class="icl2o0w1t"/><path class="foplypbjk"/><path class="xbh9r1b7z"/><path class="dtyxk1brk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:palette-duotone"} {...others} />);
}

export default Component;
