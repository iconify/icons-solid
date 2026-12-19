import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pzk9njbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pzk9njbpz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:align-vert-distribute-center"} {...others} />);
}

export default Component;
