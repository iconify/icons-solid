import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ropxeb6op.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ropxeb6op"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:git-pull-request"} {...others} />);
}

export default Component;
