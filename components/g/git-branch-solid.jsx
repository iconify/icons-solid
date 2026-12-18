import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/up9cn2bxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="up9cn2bxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:git-branch-solid"} {...others} />);
}

export default Component;
