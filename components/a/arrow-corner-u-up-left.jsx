import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m3i9crb0v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m3i9crb0v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:arrow-corner-u-up-left"} {...others} />);
}

export default Component;
