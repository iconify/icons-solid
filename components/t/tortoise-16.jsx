import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cxk9fgbrd.css';
import '../../css/s/s0x_det9s.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="cxk9fgbrd"/><path clip-rule="evenodd" class="s0x_det9s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:tortoise-16"} {...others} />);
}

export default Component;
