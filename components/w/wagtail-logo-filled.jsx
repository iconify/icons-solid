import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rsb8hxbtn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rsb8hxbtn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wagtail-logo-filled"} {...others} />);
}

export default Component;
