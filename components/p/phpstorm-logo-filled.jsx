import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a_01uvbgy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a_01uvbgy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phpstorm-logo-filled"} {...others} />);
}

export default Component;
