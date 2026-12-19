import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c_x8gdzbv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c_x8gdzbv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hard-drive-2"} {...others} />);
}

export default Component;
