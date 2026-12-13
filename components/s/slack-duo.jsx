import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ri5x1mbmc.css';
import '../../css/o/owms0752w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ri5x1mbmc secondary"/><path class="owms0752w primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:slack-duo"} {...others} />);
}

export default Component;
