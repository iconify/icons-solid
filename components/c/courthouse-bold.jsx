import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q13_4mwew.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q13_4mwew"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:courthouse-bold"} {...others} />);
}

export default Component;
