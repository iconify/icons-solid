import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fuvqgq57m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fuvqgq57m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notification-bell-on"} {...others} />);
}

export default Component;
