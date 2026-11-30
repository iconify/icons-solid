import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h4lttsb2f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h4lttsb2f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:google-gemini-logo-filled"} {...others} />);
}

export default Component;
