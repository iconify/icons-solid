import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s0f2l0x9b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s0f2l0x9b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apache-openoffice-logo-filled"} {...others} />);
}

export default Component;
