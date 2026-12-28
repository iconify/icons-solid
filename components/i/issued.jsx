import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exiknq9cn.css';
import '../../css/x/x9bpue5os.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="exiknq9cn"/><path class="x9bpue5os"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:issued"} {...others} />);
}

export default Component;
