import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wy30_ptbi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wy30_ptbi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gradle-logo"} {...others} />);
}

export default Component;
