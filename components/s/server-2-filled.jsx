import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nu-vq3-sp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nu-vq3-sp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:server-2-filled"} {...others} />);
}

export default Component;
