import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xkunm-mqe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xkunm-mqe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:typescript-solid"} {...others} />);
}

export default Component;
