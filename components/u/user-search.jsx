import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/r/rg-bdgbti.css';
import '../../css/s/srjde3olc.css';
import '../../css/b/bd4o-q5fz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kk51i4_oo"/><path class="rg-bdgbti"/><path class="srjde3olc"/><path class="bd4o-q5fz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-search"} {...others} />);
}

export default Component;
