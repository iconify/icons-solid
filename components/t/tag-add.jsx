import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/x/xraunw90m.css';
import '../../css/p/pqck5sb6w.css';
import '../../css/a/awg9p1b9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="xraunw90m"/><path class="pqck5sb6w"/><path class="awg9p1b9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tag-add"} {...others} />);
}

export default Component;
