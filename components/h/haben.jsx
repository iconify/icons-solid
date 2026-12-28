import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o_9pox2ct.css';
import '../../css/f/fegh_1i6b.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="o_9pox2ct"/><path class="fegh_1i6b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:haben"} {...others} />);
}

export default Component;
