import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/see4kf3pn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="see4kf3pn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-left-bar-4"} {...others} />);
}

export default Component;
