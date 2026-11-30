import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m379dj6xf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m379dj6xf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:httpie-logo"} {...others} />);
}

export default Component;
