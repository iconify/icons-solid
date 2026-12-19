import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mf2xrmz-j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mf2xrmz-j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flag-2-bold"} {...others} />);
}

export default Component;
