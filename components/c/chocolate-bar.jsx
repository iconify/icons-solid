import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ebhx_33mr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ebhx_33mr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:chocolate-bar"} {...others} />);
}

export default Component;
