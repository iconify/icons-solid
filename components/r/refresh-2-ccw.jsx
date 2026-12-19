import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wqf8wubjt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wqf8wubjt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:refresh-2-ccw"} {...others} />);
}

export default Component;
