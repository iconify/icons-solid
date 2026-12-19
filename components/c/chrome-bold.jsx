import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j9zrskbsl.css';
import '../../css/h/hj9s3ackq.css';
import '../../css/u/u2methzip.css';
import '../../css/z/z4-d34bjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j9zrskbsl"/><path class="hj9s3ackq"/><path class="u2methzip"/><path class="z4-d34bjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chrome-bold"} {...others} />);
}

export default Component;
