import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/skko_acpk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="skko_acpk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:unpkg-logo-filled"} {...others} />);
}

export default Component;
