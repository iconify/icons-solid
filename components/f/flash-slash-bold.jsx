import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/x/x5y6yyamt.css';
import '../../css/a/ah935ssfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e4huvq9ck"/><path class="x5y6yyamt"/><path class="ah935ssfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-slash-bold"} {...others} />);
}

export default Component;
