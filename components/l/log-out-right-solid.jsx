import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ayyi8ocjm.css';
import '../../css/f/fh5mj4u8q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ayyi8ocjm"/><path class="fh5mj4u8q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:log-out-right-solid"} {...others} />);
}

export default Component;
