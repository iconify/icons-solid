import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/myko9cb-d.css';
import '../../css/z/z6f3ps9tf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="myko9cb-d"/><path class="z6f3ps9tf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:paperclip-vertical-duo-stroke"} {...others} />);
}

export default Component;
