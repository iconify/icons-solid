import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ibv4iro3w.css';

const viewBox = {"width":12,"height":20};
const content = `<path clip-rule="evenodd" class="ibv4iro3w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:twingate-dark"} {...others} />);
}

export default Component;
