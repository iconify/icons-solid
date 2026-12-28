import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a_9asg1zx.css';
import '../../css/d/dtpp0mbeu.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="a_9asg1zx"/><path class="dtpp0mbeu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:so-1x1"} {...others} />);
}

export default Component;
