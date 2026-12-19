import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zud-6tbmq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zud-6tbmq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-circle-vert-line"} {...others} />);
}

export default Component;
