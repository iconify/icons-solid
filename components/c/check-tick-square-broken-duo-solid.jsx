import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lr7zz2fgi.css';
import '../../css/o/obbr50d7z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lr7zz2fgi"/><path class="obbr50d7z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:check-tick-square-broken-duo-solid"} {...others} />);
}

export default Component;
