import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ou4nydx9m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ou4nydx9m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circle-dollar-sign-off-solid"} {...others} />);
}

export default Component;
