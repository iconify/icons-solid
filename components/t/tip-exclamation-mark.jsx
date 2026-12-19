import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ol1w8mbsz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ol1w8mbsz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:tip-exclamation-mark"} {...others} />);
}

export default Component;
