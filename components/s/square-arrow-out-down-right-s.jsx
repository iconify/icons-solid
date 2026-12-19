import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c99l1jf0o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c99l1jf0o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-arrow-out-down-right-s"} {...others} />);
}

export default Component;
