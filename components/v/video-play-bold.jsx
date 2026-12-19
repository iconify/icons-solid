import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jx-yy7bpl.css';
import '../../css/g/gz2mdkb6u.css';
import '../../css/c/ceok48bni.css';
import '../../css/g/g5jkaiaup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jx-yy7bpl"/><path class="gz2mdkb6u"/><path class="ceok48bni"/><path class="g5jkaiaup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-play-bold"} {...others} />);
}

export default Component;
