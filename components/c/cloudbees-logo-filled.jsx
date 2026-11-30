import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j13adbbte.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j13adbbte"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloudbees-logo-filled"} {...others} />);
}

export default Component;
