import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x0zksbchr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x0zksbchr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:auth0-logo"} {...others} />);
}

export default Component;
