import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s2mt10adu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s2mt10adu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:move-diagonal-gloss"} {...others} />);
}

export default Component;
