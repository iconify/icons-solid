import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yrqbjs7nr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yrqbjs7nr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-quadrilateral-left"} {...others} />);
}

export default Component;
