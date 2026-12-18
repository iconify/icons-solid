import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/waek4bbtw.css';
import '../../css/x/xby5hj1lu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="waek4bbtw"/><path class="xby5hj1lu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:truck-duo-solid"} {...others} />);
}

export default Component;
