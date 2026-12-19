import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vqo0klucp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vqo0klucp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:battery-error-l"} {...others} />);
}

export default Component;
