import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sl80l8brh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sl80l8brh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:formspree-logo-filled"} {...others} />);
}

export default Component;
