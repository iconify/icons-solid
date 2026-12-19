import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o8g0ec6hz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o8g0ec6hz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:poker-spade"} {...others} />);
}

export default Component;
