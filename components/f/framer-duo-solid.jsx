import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jf3rkgbrp.css';
import '../../css/y/yfs68or3w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jf3rkgbrp"/><path class="yfs68or3w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:framer-duo-solid"} {...others} />);
}

export default Component;
