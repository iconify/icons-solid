import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jxxussbdq.css';
import '../../css/m/m-ju5__ft.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jxxussbdq"/><path class="m-ju5__ft"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:bluetooth-on-duo-stroke"} {...others} />);
}

export default Component;
