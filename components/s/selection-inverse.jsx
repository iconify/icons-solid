import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cfeanpyqj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cfeanpyqj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:selection-inverse"} {...others} />);
}

export default Component;
