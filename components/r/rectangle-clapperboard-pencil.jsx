import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o2_jdsbnl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o2_jdsbnl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rectangle-clapperboard-pencil"} {...others} />);
}

export default Component;
