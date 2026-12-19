import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j4c-t08gu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j4c-t08gu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-chevron-line-up"} {...others} />);
}

export default Component;
