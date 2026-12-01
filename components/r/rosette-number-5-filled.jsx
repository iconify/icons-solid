import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w_6kdj7xn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w_6kdj7xn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:rosette-number-5-filled"} {...others} />);
}

export default Component;
