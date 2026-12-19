import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i6sjl3b7b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i6sjl3b7b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:ruler-2"} {...others} />);
}

export default Component;
