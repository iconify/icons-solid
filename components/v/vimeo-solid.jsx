import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/drl4kwfex.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="drl4kwfex"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:vimeo-solid"} {...others} />);
}

export default Component;
