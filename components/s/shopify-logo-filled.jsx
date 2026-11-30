import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v3m4qlnwn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v3m4qlnwn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shopify-logo-filled"} {...others} />);
}

export default Component;
