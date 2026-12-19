import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zmbpf8jeo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zmbpf8jeo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-image-dashed"} {...others} />);
}

export default Component;
