import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jo1i-vb5s.css';
import '../../css/f/fmf6yybho.css';
import '../../css/l/lw97ktbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jo1i-vb5s"/><path class="fmf6yybho"/><path class="lw97ktbqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crop-bold"} {...others} />);
}

export default Component;
