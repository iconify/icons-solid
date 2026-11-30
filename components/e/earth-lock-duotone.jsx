import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/ch9sfccrc.css';
import '../../css/g/ghnj-ebsk.css';
import '../../css/b/bxxkd5ujx.css';
import '../../css/u/u8-7xkb1q.css';
import '../../css/a/aewp4ws4z.css';
import '../../css/d/dw617o57z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ch9sfccrc"/><path class="ghnj-ebsk"/><path class="bxxkd5ujx"/><path class="u8-7xkb1q"/><path class="aewp4ws4z"/><path class="dw617o57z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:earth-lock-duotone"} {...others} />);
}

export default Component;
