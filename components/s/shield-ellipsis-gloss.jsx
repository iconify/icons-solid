import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h7o1_lbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h7o1_lbgv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shield-ellipsis-gloss"} {...others} />);
}

export default Component;
