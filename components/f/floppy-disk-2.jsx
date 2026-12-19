import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y_idbo2pf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y_idbo2pf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:floppy-disk-2"} {...others} />);
}

export default Component;
