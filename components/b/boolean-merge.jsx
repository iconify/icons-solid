import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/od3v9abrf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="od3v9abrf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:boolean-merge"} {...others} />);
}

export default Component;
