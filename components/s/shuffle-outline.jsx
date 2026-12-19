import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z7pv62bfx.css';
import '../../css/a/a4r0y9abu.css';
import '../../css/s/sjgxm2bqy.css';
import '../../css/o/oerdyj-mq.css';
import '../../css/r/r0s5ugahg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z7pv62bfx"/><path class="a4r0y9abu"/><path class="sjgxm2bqy"/><path class="oerdyj-mq"/><path class="r0s5ugahg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shuffle-outline"} {...others} />);
}

export default Component;
