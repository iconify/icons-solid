import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jqwm0spmi.css';
import '../../css/p/pcumq2tax.css';
import '../../css/o/om3nyiban.css';
import '../../css/i/iyhnuee4l.css';
import '../../css/a/a0md8qvls.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="jqwm0spmi"/><path class="pcumq2tax"/><path class="om3nyiban"/><circle class="iyhnuee4l"/><path class="a0md8qvls"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:np-1x1"} {...others} />);
}

export default Component;
