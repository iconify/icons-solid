import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/ch09t93bb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ch09t93bb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:squares-overlap-dots"} {...others} />);
}

export default Component;
