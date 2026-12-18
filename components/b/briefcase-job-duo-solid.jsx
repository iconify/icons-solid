import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rfmrssbbf.css';
import '../../css/p/p96x_c7ow.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rfmrssbbf"/><path clip-rule="evenodd" class="p96x_c7ow"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:briefcase-job-duo-solid"} {...others} />);
}

export default Component;
