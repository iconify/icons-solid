import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zzi45ubjj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zzi45ubjj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:medusa-logo"} {...others} />);
}

export default Component;
