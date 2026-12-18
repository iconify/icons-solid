import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cgtvh035g.css';
import '../../css/i/iw1u8sbzs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cgtvh035g"/><path class="iw1u8sbzs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:upload-bar-up-duo-stroke"} {...others} />);
}

export default Component;
