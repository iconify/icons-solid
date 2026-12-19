import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aag-7kbpg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aag-7kbpg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:git-pull-request-arrow"} {...others} />);
}

export default Component;
