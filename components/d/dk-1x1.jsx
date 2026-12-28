import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k337cmhlp.css';
import '../../css/r/rh3-qmjro.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="k337cmhlp"/><path class="rh3-qmjro"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:dk-1x1"} {...others} />);
}

export default Component;
