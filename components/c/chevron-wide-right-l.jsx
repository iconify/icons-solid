import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lrum1wywb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lrum1wywb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chevron-wide-right-l"} {...others} />);
}

export default Component;
