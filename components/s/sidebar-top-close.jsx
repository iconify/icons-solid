import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tkkbn6btw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tkkbn6btw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:sidebar-top-close"} {...others} />);
}

export default Component;
