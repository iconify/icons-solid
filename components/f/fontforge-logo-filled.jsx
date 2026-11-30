import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pi0fv9bup.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pi0fv9bup"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fontforge-logo-filled"} {...others} />);
}

export default Component;
