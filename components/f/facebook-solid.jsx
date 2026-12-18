import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jxhg1sb0m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jxhg1sb0m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:facebook-solid"} {...others} />);
}

export default Component;
