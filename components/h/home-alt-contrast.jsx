import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pcout2bqe.css';
import '../../css/j/j4a2n0bks.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pcout2bqe"/><path class="j4a2n0bks"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-alt-contrast"} {...others} />);
}

export default Component;
