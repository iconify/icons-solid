import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nz-u_nbic.css';
import '../../css/j/jy5zycc2y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nz-u_nbic"/><path class="jy5zycc2y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eye-off-duo-stroke"} {...others} />);
}

export default Component;
