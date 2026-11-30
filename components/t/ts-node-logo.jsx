import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kqs2ksbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kqs2ksbmp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ts-node-logo"} {...others} />);
}

export default Component;
