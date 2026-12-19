import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oi7nl1u8t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oi7nl1u8t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-element-horiz-tl"} {...others} />);
}

export default Component;
