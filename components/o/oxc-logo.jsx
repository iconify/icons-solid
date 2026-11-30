import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nw7nv_8-r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nw7nv_8-r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:oxc-logo"} {...others} />);
}

export default Component;
