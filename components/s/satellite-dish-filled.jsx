import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u5p5c5b1u.css';
import '../../css/j/j9sz1-bat.css';
import '../../css/y/y3t315bqk.css';
import '../../css/t/terjuc6jb.css';
import '../../css/h/hmvdk3b8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u5p5c5b1u"/><path class="j9sz1-bat"/><path class="y3t315bqk"/><path class="terjuc6jb"/><path class="hmvdk3b8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:satellite-dish-filled"} {...others} />);
}

export default Component;
