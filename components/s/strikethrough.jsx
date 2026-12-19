import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ko5wh5k4q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ko5wh5k4q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:strikethrough"} {...others} />);
}

export default Component;
