import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qmj2ss35o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qmj2ss35o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:elastic-cloud-logo-filled"} {...others} />);
}

export default Component;
