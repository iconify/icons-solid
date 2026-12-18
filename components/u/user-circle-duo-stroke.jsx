import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/udgji8wla.css';
import '../../css/c/ckha3fbwo.css';
import '../../css/n/nhz35-byc.css';
import '../../css/z/zdsdvjzkp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="udgji8wla"/><path class="ckha3fbwo"/><path class="nhz35-byc"/><path clip-rule="evenodd" class="zdsdvjzkp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-circle-duo-stroke"} {...others} />);
}

export default Component;
