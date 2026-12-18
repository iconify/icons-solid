import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hhbg5ybee.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hhbg5ybee"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lightning-thunder-electric-on"} {...others} />);
}

export default Component;
