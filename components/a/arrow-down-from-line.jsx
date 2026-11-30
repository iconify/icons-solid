import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iji23_t1u.css';
import '../../css/b/bvey5978p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iji23_t1u"/><path class="bvey5978p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-down-from-line"} {...others} />);
}

export default Component;
