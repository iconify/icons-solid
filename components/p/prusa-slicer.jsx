import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zwp8u4bnp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zwp8u4bnp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:prusa-slicer"} {...others} />);
}

export default Component;
