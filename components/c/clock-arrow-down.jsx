import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e796pmb5z.css';
import '../../css/a/ad03o1t6o.css';
import '../../css/j/j8ivzdbyv.css';
import '../../css/k/kb0gfubmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e796pmb5z"/><path class="ad03o1t6o"/><path class="j8ivzdbyv"/><path class="kb0gfubmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-arrow-down"} {...others} />);
}

export default Component;
