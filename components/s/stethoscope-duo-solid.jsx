import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lh2zdobce.css';
import '../../css/p/p0gvqjbqp.css';
import '../../css/s/s44d4s75b.css';
import '../../css/s/s8qxwdbgj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lh2zdobce"/><path class="p0gvqjbqp"/><path class="s44d4s75b"/><path class="s8qxwdbgj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:stethoscope-duo-solid"} {...others} />);
}

export default Component;
