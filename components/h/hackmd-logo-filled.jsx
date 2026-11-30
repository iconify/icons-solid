import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/me5tgx6bt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="me5tgx6bt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hackmd-logo-filled"} {...others} />);
}

export default Component;
