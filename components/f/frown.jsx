import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/i/ig336cc3e.css';
import '../../css/o/ow13vdf2n.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="ig336cc3e"/><path class="ow13vdf2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:frown"} {...others} />);
}

export default Component;
