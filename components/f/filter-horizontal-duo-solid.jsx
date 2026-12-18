import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bzmi6_8sa.css';
import '../../css/s/szphw4sxc.css';
import '../../css/w/w0o7f6b0z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bzmi6_8sa"/><path class="szphw4sxc"/><path class="w0o7f6b0z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-horizontal-duo-solid"} {...others} />);
}

export default Component;
