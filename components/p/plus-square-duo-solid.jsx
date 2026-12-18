import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lr7zz2fgi.css';
import '../../css/x/xk87__e4e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lr7zz2fgi"/><path class="xk87__e4e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:plus-square-duo-solid"} {...others} />);
}

export default Component;
