import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y6rxzu4_m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y6rxzu4_m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:message-square-2-text-off"} {...others} />);
}

export default Component;
