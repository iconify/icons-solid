import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y7l2_p9wk.css';
import '../../css/o/o8oz51b4j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y7l2_p9wk"/><path class="o8oz51b4j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:multiple-cross-cancel-duo-stroke"} {...others} />);
}

export default Component;
