import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gme9axqnn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gme9axqnn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:bell-minus-corner"} {...others} />);
}

export default Component;
