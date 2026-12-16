import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jyq-blb_p.css';
import '../../css/g/gth1omdkm.css';
import '../../css/f/ff1k2t-7r.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="jyq-blb_p"/><path class="gth1omdkm"/><path class="ff1k2t-7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:locker"} {...others} />);
}

export default Component;
