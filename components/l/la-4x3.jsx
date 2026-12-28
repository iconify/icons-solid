import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dbwss0bxe.css';
import '../../css/a/aktxs40lt.css';
import '../../css/s/so6awobqx.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="dbwss0bxe"/><path class="aktxs40lt"/><circle class="so6awobqx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:la-4x3"} {...others} />);
}

export default Component;
