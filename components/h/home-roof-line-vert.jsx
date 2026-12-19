import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o44zij0fo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o44zij0fo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:home-roof-line-vert"} {...others} />);
}

export default Component;
