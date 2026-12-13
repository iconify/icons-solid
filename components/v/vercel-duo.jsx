import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c201mrift.css';
import '../../css/m/m47midzaa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c201mrift secondary"/><path class="m47midzaa primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:vercel-duo"} {...others} />);
}

export default Component;
