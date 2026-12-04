import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i-3l4zb7m.css';
import '../../css/f/f8102rb4e.css';
import '../../css/g/g8jguio3c.css';
import '../../css/t/txyo9db-q.css';
import '../../css/a/a90_5ibsa.css';

const viewBox = {"width":21,"height":21};
const content = `<path class="i-3l4zb7m"/><path class="f8102rb4e"/><path class="g8jguio3c"/><path class="txyo9db-q"/><path class="a90_5ibsa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:logbrew"} {...others} />);
}

export default Component;
