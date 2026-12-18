import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p5b2pm0an.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p5b2pm0an"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:flag-solid"} {...others} />);
}

export default Component;
