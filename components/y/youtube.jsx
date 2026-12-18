import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oeth1n_7j.css';
import '../../css/c/c_9p2xb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oeth1n_7j"/><path class="c_9p2xb_v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:youtube"} {...others} />);
}

export default Component;
