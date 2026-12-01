import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iw4el70hf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iw4el70hf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:traffic-lights-filled"} {...others} />);
}

export default Component;
