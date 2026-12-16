import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z9wcsrcug.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k z9wcsrcug"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shankh-solid"} {...others} />);
}

export default Component;
