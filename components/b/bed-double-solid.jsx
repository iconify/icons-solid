import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b-e9q7nan.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b-e9q7nan"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-double-solid"} {...others} />);
}

export default Component;
