import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w9hmsn6yf.css';
import '../../css/n/nm4is61gg.css';
import '../../css/z/z3c71dbbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w9hmsn6yf"/><path class="nm4is61gg"/><path class="w9hmsn6yf"/><path class="z3c71dbbg"/><path class="nm4is61gg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:library-big-duotone"} {...others} />);
}

export default Component;
