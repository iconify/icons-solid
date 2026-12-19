import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kd9k7xbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kd9k7xbuy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:traffic-sign-keep-up-right"} {...others} />);
}

export default Component;
