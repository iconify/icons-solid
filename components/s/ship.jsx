import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uc-qki6ik.css';
import '../../css/o/o9-4wkb-q.css';
import '../../css/k/k7y3-zb_t.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="uc-qki6ik"/><path class="o9-4wkb-q"/><path class="k7y3-zb_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ship"} {...others} />);
}

export default Component;
