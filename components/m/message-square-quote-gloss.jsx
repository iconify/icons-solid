import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f1dr5bcjz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f1dr5bcjz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-square-quote-gloss"} {...others} />);
}

export default Component;
