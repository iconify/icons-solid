import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e4gsc5boz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e4gsc5boz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mapbox-logo-filled"} {...others} />);
}

export default Component;
