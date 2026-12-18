import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/buh4jb4pu.css';
import '../../css/t/tyo29_b1u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="buh4jb4pu"/><path class="tyo29_b1u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-rain-duo-stroke"} {...others} />);
}

export default Component;
