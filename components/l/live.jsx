import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o33ocnbct.css';
import '../../css/h/ha648ob3k.css';
import '../../css/u/umuzxfbpz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="o33ocnbct"/><path class="ha648ob3k"/><path class="umuzxfbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:live"} {...others} />);
}

export default Component;
