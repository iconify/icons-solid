import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h7dmlilsf.css';
import '../../css/q/qip509bka.css';
import '../../css/v/vt1romw-s.css';
import '../../css/i/ixvvw8pdr.css';
import '../../css/g/gsffwqpzp.css';
import '../../css/b/bu-txlbwl.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="h7dmlilsf"/><path class="qip509bka"/><path class="vt1romw-s"/><path class="ixvvw8pdr"/><path class="gsffwqpzp"/><path class="bu-txlbwl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:za-1x1"} {...others} />);
}

export default Component;
