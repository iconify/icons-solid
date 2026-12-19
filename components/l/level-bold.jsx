import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w50pz7zxh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w50pz7zxh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:level-bold"} {...others} />);
}

export default Component;
