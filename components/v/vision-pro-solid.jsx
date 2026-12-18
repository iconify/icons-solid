import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g5w6v93pi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g5w6v93pi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:vision-pro-solid"} {...others} />);
}

export default Component;
