import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j8cx9ebss.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j8cx9ebss"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nebulas-nas-bold"} {...others} />);
}

export default Component;
