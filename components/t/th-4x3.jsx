import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t7-r9z9ov.css';
import '../../css/h/hq0ltsbgj.css';
import '../../css/y/ylww9rm1d.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="t7-r9z9ov"/><path class="hq0ltsbgj"/><path class="ylww9rm1d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:th-4x3"} {...others} />);
}

export default Component;
