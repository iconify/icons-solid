import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cnu-kdblc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cnu-kdblc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:subtitle-bold"} {...others} />);
}

export default Component;
