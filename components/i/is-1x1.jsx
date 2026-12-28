import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v1kkhcbak.css';
import '../../css/y/y_mjx5bcr.css';
import '../../css/h/ht7xav-2j.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v1kkhcbak"/><path class="y_mjx5bcr"/><path class="ht7xav-2j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:is-1x1"} {...others} />);
}

export default Component;
