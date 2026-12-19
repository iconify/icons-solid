import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ob7yf1aqg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ob7yf1aqg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:computer-exclamation-mark"} {...others} />);
}

export default Component;
