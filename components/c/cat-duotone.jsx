import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cp7f7pboz.css';
import '../../css/w/wco-1ubgf.css';
import '../../css/w/wd5c3hbyf.css';
import '../../css/w/w7hll-p6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cp7f7pboz"/><path class="cp7f7pboz"/><path class="wco-1ubgf"/><path class="wd5c3hbyf"/><path class="w7hll-p6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cat-duotone"} {...others} />);
}

export default Component;
