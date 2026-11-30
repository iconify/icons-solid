import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b97q3omiz.css';
import '../../css/j/j6wq8frvi.css';
import '../../css/x/xlu_q9fih.css';
import '../../css/a/aqh6dwzbj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="b97q3omiz"/><path transform="translate(-.664 -.664)scale(1.083)" class="j6wq8frvi"/><path transform="translate(-.664 -.664)scale(1.083)" class="xlu_q9fih"/><path transform="translate(-.664 -.664)scale(1.083)" class="aqh6dwzbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:scan-text"} {...others} />);
}

export default Component;
