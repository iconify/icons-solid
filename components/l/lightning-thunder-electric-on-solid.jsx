import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i_zf9tbju.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i_zf9tbju"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lightning-thunder-electric-on-solid"} {...others} />);
}

export default Component;
