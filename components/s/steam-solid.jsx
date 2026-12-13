import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrjy3rbqw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nrjy3rbqw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:steam-solid"} {...others} />);
}

export default Component;
