import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y90l3ubmy.css';
import '../../css/p/pbuec0bvg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y90l3ubmy"/><path class="pbuec0bvg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:calendar-filled-duo-solid"} {...others} />);
}

export default Component;
