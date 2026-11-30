import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yafx1lxno.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yafx1lxno"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:preact-logo-filled"} {...others} />);
}

export default Component;
