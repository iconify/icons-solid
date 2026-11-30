import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n2ndx3j5f.css';
import '../../css/l/li2bddc3q.css';
import '../../css/q/q9_ehacjv.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="n2ndx3j5f"/><path class="li2bddc3q"/><path class="q9_ehacjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:remote"} {...others} />);
}

export default Component;
