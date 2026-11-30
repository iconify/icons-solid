import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vht1zkbzq.css';
import '../../css/t/taeuawbij.css';
import '../../css/y/y3g1rbdtn.css';
import '../../css/v/vrurwxavd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vht1zkbzq"/><path transform="translate(-.664 -.664)scale(1.083)" class="taeuawbij"/><path transform="translate(-.664 -.664)scale(1.083)" class="y3g1rbdtn"/><path transform="translate(-.664 -.664)scale(1.083)" class="vrurwxavd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:shopping-cart-check"} {...others} />);
}

export default Component;
