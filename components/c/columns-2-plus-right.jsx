import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w0kf-vbmu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w0kf-vbmu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:columns-2-plus-right"} {...others} />);
}

export default Component;
