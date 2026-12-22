import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wmo9tlb1w.css';
import '../../css/m/mug8bcccv.css';
import '../../css/z/zbrr10b9n.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wmo9tlb1w"/><path class="mug8bcccv"/><path class="zbrr10b9n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:lychee-light"} {...others} />);
}

export default Component;
