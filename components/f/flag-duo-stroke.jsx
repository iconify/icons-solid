import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t3lj7_byc.css';
import '../../css/u/uad_w6bff.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t3lj7_byc"/><path class="uad_w6bff"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:flag-duo-stroke"} {...others} />);
}

export default Component;
