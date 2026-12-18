import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j_gnxebyc.css';
import '../../css/y/y4iexbrvr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j_gnxebyc"/><path class="y4iexbrvr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-thermometer-contrast"} {...others} />);
}

export default Component;
