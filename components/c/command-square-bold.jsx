import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n7z8r90pf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n7z8r90pf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-square-bold"} {...others} />);
}

export default Component;
