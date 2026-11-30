import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n2ndx3j5f.css';
import '../../css/s/s3wn6rb6l.css';
import '../../css/j/j2jvipb_v.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="n2ndx3j5f"/><path class="s3wn6rb6l"/><path class="j2jvipb_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:doorbell"} {...others} />);
}

export default Component;
