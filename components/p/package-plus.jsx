import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iaydlbwez.css';
import '../../css/e/e43wd0-ub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iaydlbwez"/><path class="e43wd0-ub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:package-plus"} {...others} />);
}

export default Component;
