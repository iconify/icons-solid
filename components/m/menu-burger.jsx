import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/zpfjf0vyp.css';
import '../../css/d/d79a7rn_w.css';
import '../../css/c/cr-sgnwzx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="zpfjf0vyp"/><path class="d79a7rn_w"/><path class="cr-sgnwzx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:menu-burger"} {...others} />);
}

export default Component;
