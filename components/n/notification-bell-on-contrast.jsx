import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oz58uoblv.css';
import '../../css/b/bndqk3xiy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oz58uoblv"/><path class="bndqk3xiy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notification-bell-on-contrast"} {...others} />);
}

export default Component;
