import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e_qlzccwr.css';

const viewBox = {"width":604.097,"height":77.111};
const content = `<path class="e_qlzccwr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:the-new-yorker"} {...others} />);
}

export default Component;
