import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yodzdln9n.css';
import '../../css/x/xxdcfb-7j.css';
import '../../css/u/umuzxfbpz.css';
import '../../css/y/yttmglb9o.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="yodzdln9n"/><path class="xxdcfb-7j"/><path class="umuzxfbpz"/><path class="yttmglb9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:podcast"} {...others} />);
}

export default Component;
