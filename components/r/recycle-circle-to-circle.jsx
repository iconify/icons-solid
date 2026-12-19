import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vfl9ap7ft.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vfl9ap7ft"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:recycle-circle-to-circle"} {...others} />);
}

export default Component;
