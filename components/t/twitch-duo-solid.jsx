import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kek6g6b-t.css';
import '../../css/q/qr9t9ibcd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kek6g6b-t"/><path class="qr9t9ibcd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:twitch-duo-solid"} {...others} />);
}

export default Component;
