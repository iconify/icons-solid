import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x5y3okbyg.css';
import '../../css/q/q9_vrgo9j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x5y3okbyg"/><path class="q9_vrgo9j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:telegram-duo-solid"} {...others} />);
}

export default Component;
