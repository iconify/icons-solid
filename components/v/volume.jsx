import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fs8_-1bad.css';
import '../../css/i/ioiq-rghh.css';
import '../../css/p/panzdpb-z.css';
import '../../css/n/nnfb2-c_s.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="fs8_-1bad"/><path class="ioiq-rghh"/><path class="panzdpb-z"/><path class="nnfb2-c_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:volume"} {...others} />);
}

export default Component;
