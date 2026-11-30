import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i1n2bgdya.css';
import '../../css/b/bagdgnb2l.css';
import '../../css/k/kk51i4_oo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i1n2bgdya"/><path class="bagdgnb2l"/><path class="kk51i4_oo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-star"} {...others} />);
}

export default Component;
