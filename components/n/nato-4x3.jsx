import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tsc_71r4j.css';
import '../../css/e/ec7qfm37g.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="tsc_71r4j"/><path class="ec7qfm37g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nato-4x3"} {...others} />);
}

export default Component;
