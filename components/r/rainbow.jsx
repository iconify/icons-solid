import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n09nw43ku.css';
import '../../css/i/i5qdntbhh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="nrj6p8qat"><path class="n09nw43ku"/><path class="i5qdntbhh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rainbow"} {...others} />);
}

export default Component;
