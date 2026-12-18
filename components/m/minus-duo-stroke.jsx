import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9o5lqgpd.css';
import '../../css/y/yeynieo-m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r9o5lqgpd"/><path class="yeynieo-m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:minus-duo-stroke"} {...others} />);
}

export default Component;
