import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/ws2w_sbde.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ws2w_sbde"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:arrow-corner-right-up"} {...others} />);
}

export default Component;
