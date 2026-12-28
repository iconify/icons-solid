import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gw-e0abnw.css';
import '../../css/e/ecq4vabtu.css';
import '../../css/r/ru6ug2bwu.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="gw-e0abnw"/><path class="ecq4vabtu"/><path class="ru6ug2bwu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:xk-4x3"} {...others} />);
}

export default Component;
