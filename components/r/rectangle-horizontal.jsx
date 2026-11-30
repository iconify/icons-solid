import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ffg-0yn9a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ffg-0yn9a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rectangle-horizontal"} {...others} />);
}

export default Component;
