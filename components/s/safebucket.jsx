import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f0w4n8bjf.css';
import '../../css/i/i7jhbh_wb.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="f0w4n8bjf"/><path class="i7jhbh_wb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:safebucket"} {...others} />);
}

export default Component;
