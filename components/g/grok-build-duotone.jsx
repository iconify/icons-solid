import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/awuaw4v9e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="awuaw4v9e primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:grok-build-duotone"} {...others} />);
}

export default Component;
