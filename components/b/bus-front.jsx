import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrsbt7qtj.css';
import '../../css/n/ncm3qknht.css';
import '../../css/e/e7i-s4btt.css';
import '../../css/q/qfb5kfbur.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="mrsbt7qtj"/><path class="ncm3qknht"/><path class="e7i-s4btt"/><path class="qfb5kfbur"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bus-front"} {...others} />);
}

export default Component;
