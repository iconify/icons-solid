import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yz6qji_dm.css';

const viewBox = {"width":256,"height":27};
const content = `<path class="yz6qji_dm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:aston-martin-lagonda"} {...others} />);
}

export default Component;
