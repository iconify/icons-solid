import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ov4rsvgfq.css';
import '../../css/d/denwo6bnr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ov4rsvgfq"/><path class="denwo6bnr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:award-medal-contrast"} {...others} />);
}

export default Component;
