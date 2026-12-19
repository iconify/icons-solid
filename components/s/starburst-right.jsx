import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i2z7c0p-e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i2z7c0p-e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:starburst-right"} {...others} />);
}

export default Component;
