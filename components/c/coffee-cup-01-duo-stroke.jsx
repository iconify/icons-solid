import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aq3fixbww.css';
import '../../css/k/ky7hjb8wt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="aq3fixbww"/><path class="ky7hjb8wt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:coffee-cup-01-duo-stroke"} {...others} />);
}

export default Component;
