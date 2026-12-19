import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/obyje1bbf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="obyje1bbf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:airpod-case-charging"} {...others} />);
}

export default Component;
