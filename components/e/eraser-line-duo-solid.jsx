import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qh9saab-r.css';
import '../../css/b/bfzk8ih3q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qh9saab-r"/><path class="bfzk8ih3q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eraser-line-duo-solid"} {...others} />);
}

export default Component;
