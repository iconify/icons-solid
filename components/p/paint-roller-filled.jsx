import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/khta1cbcy.css';
import '../../css/t/tt19l1bbw.css';
import '../../css/w/w65o0-bei.css';
import '../../css/u/u4c6psz-v.css';
import '../../css/o/ob790gbsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="khta1cbcy"/><path class="tt19l1bbw"/><path class="w65o0-bei"/><path class="u4c6psz-v"/><path class="ob790gbsh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:paint-roller-filled"} {...others} />);
}

export default Component;
