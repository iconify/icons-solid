import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zftm0hsfx.css';
import '../../css/h/hvzqtdkty.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zftm0hsfx"/><path class="hvzqtdkty"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:laptop-duo-stroke"} {...others} />);
}

export default Component;
