import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jzodehhql.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jzodehhql"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:chevrons-to-axis-dashed-vertical"} {...others} />);
}

export default Component;
