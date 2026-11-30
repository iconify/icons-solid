import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lv05-nswh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lv05-nswh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:exercism-logo"} {...others} />);
}

export default Component;
