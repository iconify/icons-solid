import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tye0eobsx.css';
import '../../css/b/bid96bfzr.css';
import '../../css/a/acouy0-xs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tye0eobsx"/><path class="bid96bfzr"/><path class="acouy0-xs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-remove-bulk"} {...others} />);
}

export default Component;
