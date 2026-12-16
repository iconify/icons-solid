import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sytkix0qk.css';
import '../../css/g/g--07ubut.css';
import '../../css/t/trd0ljbdc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sytkix0qk wm-k"/><path class="g--07ubut wm-k"/><path class="trd0ljbdc wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:banana"} {...others} />);
}

export default Component;
