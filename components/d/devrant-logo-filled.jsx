import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sr_7q-wzf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sr_7q-wzf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:devrant-logo-filled"} {...others} />);
}

export default Component;
