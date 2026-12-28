import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e7z56c_ef.css';
import '../../css/q/qfep92syg.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="e7z56c_ef"/><path class="qfep92syg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:thingport"} {...others} />);
}

export default Component;
