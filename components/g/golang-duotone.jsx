import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a1_jaobsv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a1_jaobsv primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:golang-duotone"} {...others} />);
}

export default Component;
