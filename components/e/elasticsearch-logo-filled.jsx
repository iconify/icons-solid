import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/elnxv6qkp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="elnxv6qkp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:elasticsearch-logo-filled"} {...others} />);
}

export default Component;
