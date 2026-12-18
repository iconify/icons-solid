import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vx3d2jbwv.css';
import '../../css/h/hld_5ccvz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vx3d2jbwv"/><path class="hld_5ccvz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-alt-solid"} {...others} />);
}

export default Component;
