import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s6qky21_y.css';
import '../../css/y/y4qw0vo7s.css';
import '../../css/u/ues6pirar.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s6qky21_y"/><path class="y4qw0vo7s"/><path class="ues6pirar"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:git-branch-duo-solid"} {...others} />);
}

export default Component;
