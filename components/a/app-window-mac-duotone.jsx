import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/d/dzdpzwe4o.css';
import '../../css/h/hidkiybkb.css';
import '../../css/l/lmrrugb2t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="dzdpzwe4o"/><path class="hidkiybkb"/><path class="lmrrugb2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:app-window-mac-duotone"} {...others} />);
}

export default Component;
