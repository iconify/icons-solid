import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y4fxutb6y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y4fxutb6y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wakatime-logo-filled"} {...others} />);
}

export default Component;
