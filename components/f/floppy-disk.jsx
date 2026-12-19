import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dfx1b9bat.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dfx1b9bat"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:floppy-disk"} {...others} />);
}

export default Component;
