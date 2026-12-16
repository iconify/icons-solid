import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sa3mif6xz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sa3mif6xz wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:dolphin-solid"} {...others} />);
}

export default Component;
