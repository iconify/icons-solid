import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zrk78qizg.css';
import '../../css/e/e3kqj2kge.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zrk78qizg"/><path class="e3kqj2kge"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-duo-stroke"} {...others} />);
}

export default Component;
